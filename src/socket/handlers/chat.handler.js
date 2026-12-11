import { isConversationParticipant } from "../../modules/chat/repositories/chat.repository.js";

export const registerChatHandlers = (io, socket) => {

    socket.on("conversation:join", async (data, callback) => {
        try {
            const { conversationId } = data || {};
            const userId = socket.user.id;

            if (!conversationId || !Number.isSafeInteger(Number(conversationId)) || Number(conversationId) <= 0) {
                return callback?.({
                    success: false,
                    message: "Invalid conversation ID"
                });
            }

            const isMember = await isConversationParticipant(
                conversationId,
                userId
            );

            if (!isMember) {
                return callback?.({
                    success: false,
                    message: "You are not a participant of this conversation"
                });
            }

            const room = `conversation:${conversationId}`;

            await socket.join(room);

            console.log(`User ${userId} joined room ${room}`);

            callback?.({
                success: true,
                message: "Conversation joined successfully",
                conversationId: Number(conversationId)
            });

        } catch (error) {
            console.error("Conversation join error:", error);

            callback?.({
                success: false,
                message: "Failed to join conversation"
            });
        }
    });

};