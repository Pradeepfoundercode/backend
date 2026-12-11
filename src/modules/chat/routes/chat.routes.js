import express from "express";
import { authMiddleware } from "../../../middleware/auth.middleware.js";
import {
  createConversation,
  getChatMessages,
  getConversations,
  sendChatMessage,
} from "../controllers/chat.controller.js";

const router = express.Router();

// Create or get one-to-one conversation
router.post("/conversations/:userId", authMiddleware, createConversation);

// Get logged-in user's conversations
router.get("/conversations", authMiddleware, getConversations);

// Send message
router.post(
  "/conversations/:conversationId/messages",
  authMiddleware,
  sendChatMessage,
);

// Get message history
router.get(
  "/conversations/:conversationId/messages",
  authMiddleware,
  getChatMessages,
);

export default router;
