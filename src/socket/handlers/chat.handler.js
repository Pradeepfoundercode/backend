import { isConversationParticipant } from "../../modules/chat/repositories/chat.repository.js";
import { markConversationAsRead } from "../../modules/chat/services/chat.service.js";

export const registerChatHandlers = (io, socket) => {
  socket.on("conversation:join", async (data, callback) => {
    try {
      const { conversationId } = data || {};
      const userId = socket.user.id;

      if (
        !conversationId ||
        !Number.isSafeInteger(Number(conversationId)) ||
        Number(conversationId) <= 0
      ) {
        return callback?.({
          success: false,
          message: "Invalid conversation ID",
        });
      }

      const isMember = await isConversationParticipant(conversationId, userId);

      if (!isMember) {
        return callback?.({
          success: false,
          message: "You are not a participant of this conversation",
        });
      }

      const room = `conversation:${conversationId}`;

      await socket.join(room);

      console.log(`User ${userId} joined room ${room}`);

      callback?.({
        success: true,
        message: "Conversation joined successfully",
        conversationId: Number(conversationId),
      });
    } catch (error) {
      console.error("Conversation join error:", error);

      callback?.({
        success: false,
        message: "Failed to join conversation",
      });
    }
  });

  // Mark messages as read
  socket.on("conversation:read", async (data, callback) => {
    try {
      const { conversationId } = data || {};
      const userId = socket.user.id;

      if (
        !conversationId ||
        !Number.isSafeInteger(Number(conversationId)) ||
        Number(conversationId) <= 0
      ) {
        return callback?.({
          success: false,
          message: "Invalid conversation ID",
        });
      }

      // Mark unread messages as read
      const messageIds = await markConversationAsRead(userId, conversationId);

      // Emit read receipt to conversation participants
      if (messageIds.length > 0) {
        io.to(`conversation:${conversationId}`).emit("message:read", {
          conversationId: Number(conversationId),
          readerId: Number(userId),
          messageIds,
          readAt: new Date().toISOString(),
        });
      }

      callback?.({
        success: true,
        message: "Messages marked as read",
        messageIds,
      });
    } catch (error) {
      console.error("Message Read Error:", error);

      callback?.({
        success: false,
        message: error.message,
      });
    }
  });


  // Typing Start
  socket.on("typing:start", async (data, callback) => {
    try {
      const { conversationId } = data || {};
      const userId = socket.user.id;

      if (
        !conversationId ||
        !Number.isSafeInteger(Number(conversationId)) ||
        Number(conversationId) <= 0
      ) {
        return callback?.({
          success: false,
          message: "Invalid conversation ID",
        });
      }

      // Verify conversation participant
      const isMember = await isConversationParticipant(
        conversationId,
        userId
      );

      if (!isMember) {
        return callback?.({
          success: false,
          message: "You are not a participant of this conversation",
        });
      }

      const room = `conversation:${conversationId}`;

      // Notify other participant, not sender
      socket.to(room).emit("typing:start", {
        conversationId: Number(conversationId),
        userId: Number(userId),
      });

      callback?.({
        success: true,
        message: "Typing started",
      });

    } catch (error) {
      console.error("Typing Start Error:", error);

      callback?.({
        success: false,
        message: "Failed to start typing",
      });
    }
  });


  // Typing Stop
  socket.on("typing:stop", async (data, callback) => {
    try {
      const { conversationId } = data || {};
      const userId = socket.user.id;

      if (
        !conversationId ||
        !Number.isSafeInteger(Number(conversationId)) ||
        Number(conversationId) <= 0
      ) {
        return callback?.({
          success: false,
          message: "Invalid conversation ID",
        });
      }

      // Verify conversation participant
      const isMember = await isConversationParticipant(
        conversationId,
        userId
      );

      if (!isMember) {
        return callback?.({
          success: false,
          message: "You are not a participant of this conversation",
        });
      }

      const room = `conversation:${conversationId}`;

      // Notify other participant
      socket.to(room).emit("typing:stop", {
        conversationId: Number(conversationId),
        userId: Number(userId),
      });

      callback?.({
        success: true,
        message: "Typing stopped",
      });

    } catch (error) {
      console.error("Typing Stop Error:", error);

      callback?.({
        success: false,
        message: "Failed to stop typing",
      });
    }
  });

};
