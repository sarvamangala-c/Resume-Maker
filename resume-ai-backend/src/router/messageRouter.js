import express from "express";
import { 
  sendMessage, 
  getMessages, 
  getSentMessages, 
  markAsRead, 
  deleteMessage, 
  getMessageById 
} from "../controller/messageController.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

// Send a message (protected route)
router.post("/send", isAuthenticated, sendMessage);

// Get all messages for authenticated user (inbox)
router.get("/inbox", isAuthenticated, getMessages);

// Get sent messages
router.get("/sent", isAuthenticated, getSentMessages);

// Get specific message by ID
router.get("/:messageId", isAuthenticated, getMessageById);

// Mark message as read
router.patch("/:messageId/read", isAuthenticated, markAsRead);

// Delete message
router.delete("/:messageId", isAuthenticated, deleteMessage);

export default router;
