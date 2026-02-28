import Message from "../models/Message.js";
import User from "../models/User.js";
import { catchAsyncErrors } from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../middleware/error.js";

// Send a new message
export const sendMessage = catchAsyncErrors(async (req, res, next) => {
  const { recipientEmail, subject, content, priority = "medium" } = req.body;

  // Validate required fields
  if (!recipientEmail || !subject || !content) {
    return next(new ErrorHandler("Recipient email, subject, and content are required", 400));
  }

  // Find recipient by email
  const recipient = await User.findOne({ email: recipientEmail });
  if (!recipient) {
    return next(new ErrorHandler("Recipient not found", 404));
  }

  // Check if user is trying to send message to themselves
  if (recipient._id.toString() === req.user._id.toString()) {
    return next(new ErrorHandler("Cannot send message to yourself", 400));
  }

  // Create new message
  const message = await Message.create({
    sender: req.user._id,
    recipient: recipient._id,
    subject,
    content,
    priority
  });

  // Populate sender and recipient details
  await message.populate([
    { path: 'sender', select: 'firstName lastName email' },
    { path: 'recipient', select: 'firstName lastName email' }
  ]);

  res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data: message
  });
});

// Get all messages for authenticated user (inbox)
export const getMessages = catchAsyncErrors(async (req, res, next) => {
  const { page = 1, limit = 10, unreadOnly = false } = req.query;
  
  const query = { recipient: req.user._id };
  if (unreadOnly === 'true') {
    query.isRead = false;
  }

  const messages = await Message.find(query)
    .populate('sender', 'firstName lastName email')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

  const total = await Message.countDocuments(query);
  const unreadCount = await Message.countDocuments({ 
    recipient: req.user._id, 
    isRead: false 
  });

  res.status(200).json({
    success: true,
    messages,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalMessages: total,
      unreadCount
    }
  });
});

// Get sent messages
export const getSentMessages = catchAsyncErrors(async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;

  const messages = await Message.find({ sender: req.user._id })
    .populate('recipient', 'firstName lastName email')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

  const total = await Message.countDocuments({ sender: req.user._id });

  res.status(200).json({
    success: true,
    messages,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalMessages: total
    }
  });
});

// Mark message as read
export const markAsRead = catchAsyncErrors(async (req, res, next) => {
  const { messageId } = req.params;

  const message = await Message.findOne({
    _id: messageId,
    recipient: req.user._id
  });

  if (!message) {
    return next(new ErrorHandler("Message not found", 404));
  }

  if (!message.isRead) {
    await message.markAsRead();
  }

  res.status(200).json({
    success: true,
    message: "Message marked as read"
  });
});

// Delete message
export const deleteMessage = catchAsyncErrors(async (req, res, next) => {
  const { messageId } = req.params;

  const message = await Message.findOne({
    _id: messageId,
    $or: [
      { sender: req.user._id },
      { recipient: req.user._id }
    ]
  });

  if (!message) {
    return next(new ErrorHandler("Message not found", 404));
  }

  await Message.findByIdAndDelete(messageId);

  res.status(200).json({
    success: true,
    message: "Message deleted successfully"
  });
});

// Get message by ID
export const getMessageById = catchAsyncErrors(async (req, res, next) => {
  const { messageId } = req.params;

  const message = await Message.findOne({
    _id: messageId,
    $or: [
      { sender: req.user._id },
      { recipient: req.user._id }
    ]
  }).populate([
    { path: 'sender', select: 'firstName lastName email' },
    { path: 'recipient', select: 'firstName lastName email' }
  ]);

  if (!message) {
    return next(new ErrorHandler("Message not found", 404));
  }

  // Mark as read if user is the recipient and message is unread
  if (message.recipient._id.toString() === req.user._id.toString() && !message.isRead) {
    await message.markAsRead();
  }

  res.status(200).json({
    success: true,
    message: message
  });
});
