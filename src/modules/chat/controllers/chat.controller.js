
import {
    createMessage,
    createOrGetConversation,
    getConversationMessages,
    getMyConversations
} from "../services/chat.service.js";

import { getIO } from "../../../socket/index.js";


// Create or get conversation
export const createConversation = async (req, res) => {
    try {
        const userId = req.user.id;
        const { userId: otherUserId } = req.params;

        const conversation = await createOrGetConversation(
            userId,
            otherUserId
        );

        return res.status(200).json({
            success: true,
            message: "Conversation fetched successfully",
            data: conversation
        });

    } catch (error) {
        console.error("Create Conversation Error:", error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Get logged-in user's conversations
export const getConversations = async (req, res) => {
    try {
        const userId = req.user.id;

        const conversations = await getMyConversations(userId);

        return res.status(200).json({
            success: true,
            message: "Conversations fetched successfully",
            data: conversations
        });

    } catch (error) {
        console.error("Get Conversations Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch conversations"
        });
    }
};


// Send message + Real-time broadcast
export const sendChatMessage = async (req, res) => {
    try {
        const userId = req.user.id;
        const { conversationId } = req.params;

        // 1. Save message in database
        const message = await createMessage(
            userId,
            conversationId,
            req.body
        );

        // 2. Get Socket.IO instance
        const io = getIO();

        // 3. Get conversation room
        const room = `conversation:${conversationId}`;

        // 4. Broadcast message to room participants
        io.to(room).emit("message:receive", message);

        // 5. Send response to sender
        return res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: message
        });

    } catch (error) {
        console.error("Send Message Error:", error);

        const statusCode =
            error.message === "Conversation not found or access denied"
                ? 403
                : 400;

        return res.status(statusCode).json({
            success: false,
            message: error.message
        });
    }
};


// Get message history
export const getChatMessages = async (req, res) => {
    try {
        const userId = req.user.id;
        const { conversationId } = req.params;

        const { page = 1, limit = 20 } = req.query;

        const result = await getConversationMessages(
            userId,
            conversationId,
            page,
            limit
        );

        return res.status(200).json({
            success: true,
            message: "Messages fetched successfully",
            data: result
        });

    } catch (error) {
        console.error("Get Messages Error:", error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
