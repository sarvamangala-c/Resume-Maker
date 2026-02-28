import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Sender is required"]
  },
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Recipient is required"]
  },
  subject: {
    type: String,
    required: [true, "Subject is required"],
    trim: true,
    maxLength: [200, "Subject cannot exceed 200 characters"]
  },
  content: {
    type: String,
    required: [true, "Message content is required"],
    trim: true,
    maxLength: [2000, "Message content cannot exceed 2000 characters"]
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: {
    type: Date
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium"
  }
}, {
  timestamps: true
});

// Index for efficient querying
messageSchema.index({ recipient: 1, createdAt: -1 });
messageSchema.index({ sender: 1, createdAt: -1 });

// Virtual for message age
messageSchema.virtual('messageAge').get(function() {
  return Date.now() - this.createdAt;
});

// Method to mark message as read
messageSchema.methods.markAsRead = function() {
  this.isRead = true;
  this.readAt = new Date();
  return this.save();
};

export default mongoose.model("Message", messageSchema);
