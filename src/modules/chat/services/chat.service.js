
import pool from "../../../config/db.js";

import {
    findOrCreateConversation,
    getMessageHistoryRepository,
    getUserConversations,
    isConversationParticipant,
    markMessagesAsReadRepository,
    sendMessageRepository
} from "../repositories/chat.repository.js";


// Create or get one-to-one conversation
export const createOrGetConversation = async (userId, otherUserId) => {

    // Check valid user IDs
    if (!userId || !otherUserId) {
        throw new Error("Both user IDs are required");
    }

    // User cannot create conversation with himself
    if (Number(userId) === Number(otherUserId)) {
        throw new Error("You cannot create conversation with yourself");
    }

    // Check whether other user exists
    const [users] = await pool.execute(
        "SELECT id FROM users WHERE id = ?",
        [otherUserId]
    );

    if (users.length === 0) {
        throw new Error("User not found");
    }

    // Find existing conversation or create new one
    const conversation = await findOrCreateConversation(
        userId,
        otherUserId
    );

    return conversation;
};


// Get logged-in user's conversations
export const getMyConversations = async (userId) => {

    if (!userId) {
        throw new Error("User ID is required");
    }

    const conversations = await getUserConversations(userId);

    return conversations;
};










const ALLOWED_MESSAGE_TYPES = ["text", "image"];

// Send message
export const createMessage = async (userId, conversationId, data) => {

    const { content, messageType = "text", attachmentUrl } = data;

    if (!conversationId || !Number.isInteger(Number(conversationId)) ||
        Number(conversationId) <= 0) {
        throw new Error("Invalid conversation ID");
    }

    if (!ALLOWED_MESSAGE_TYPES.includes(messageType)) {
        throw new Error("Invalid message type");
    }

    // Text message validation
    if (messageType === "text") {
        if (typeof content !== "string" || !content.trim()) {
            throw new Error("Message content is required");
        }

        if (content.length > 10000) {
            throw new Error("Message is too long");
        }
    }

    // Image message validation
    if (messageType === "image") {
        if (typeof attachmentUrl !== "string" || !attachmentUrl.trim()) {
            throw new Error("Image URL is required");
        }
    }

    const message = await sendMessageRepository({
        conversationId,
        senderId: userId,
        content: messageType === "text" ? content.trim() : null,
        messageType,
        attachmentUrl: messageType === "image" ? attachmentUrl.trim() : null
    });

    if (!message) {
        throw new Error("Conversation not found or access denied");
    }

    return message;
};


// Get message history
export const getConversationMessages = async (
    userId,
    conversationId,
    page = 1,
    limit = 20
) => {

    if (!Number.isInteger(Number(conversationId)) ||
        Number(conversationId) <= 0) {
        throw new Error("Invalid conversation ID");
    }

    page = Math.max(1, Number(page) || 1);
    limit = Math.min(100, Math.max(1, Number(limit) || 20));

    const offset = (page - 1) * limit;

    const messages = await getMessageHistoryRepository(
        conversationId,
        userId,
        limit,
        offset
    );

    return {
        messages,
        pagination: {
            page,
            limit,
            hasMore: messages.length === limit
        }
    };
};



// Mark conversation messages as read
export const markConversationAsRead = async (
    userId,
    conversationId
) => {

    if (!userId || !conversationId) {
        throw new Error("User ID and conversation ID are required");
    }

    const isMember = await isConversationParticipant(
        conversationId,
        userId
    );

    if (!isMember) {
        throw new Error("Conversation not found or access denied");
    }

    const messageIds = await markMessagesAsReadRepository(
        conversationId,
        userId
    );

    return messageIds;
};

