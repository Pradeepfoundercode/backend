
import { Server } from "socket.io";

import { registerTimerHandlers } from "./handlers/timer.handler.js";
import { registerChatHandlers } from "./handlers/chat.handler.js";
import { socketAuthMiddleware } from "../middleware/socket.middleware.js";

let io;

// userId => Set of socket IDs
const onlineUsers = new Map();

export const initSocket = (httpServer) => {

    io = new Server(httpServer, {
        cors: {
            origin:
                process.env.FRONTEND_URL ||
                "https://chat-app-gamma-eight-74.vercel.app",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    // Socket authentication
    io.use(socketAuthMiddleware);

    io.on("connection", (socket) => {

        const userId = String(socket.user.id);

        console.log("User connected:", userId);
        console.log("Socket ID:", socket.id);

        // Add socket to user's connections
        if (!onlineUsers.has(userId)) {
            onlineUsers.set(userId, new Set());
        }

        onlineUsers.get(userId).add(socket.id);

        // Send current online users to newly connected user
        socket.emit(
            "presence:online-users",
            Array.from(onlineUsers.keys()).map(Number)
        );

        // Notify everyone about user's online status
        io.emit("presence:update", {
            userId: Number(userId),
            isOnline: true
        });

        // Send current online users on frontend request
        socket.on("presence:get-online-users", (callback) => {

            if (typeof callback === "function") {
                callback(
                    Array.from(onlineUsers.keys()).map(Number)
                );
            }

        });

        // Welcome event
        socket.emit("server:welcome", {
            message: "Socket connected successfully",
            userId: socket.user.id,
            socketId: socket.id
        });

        // Register existing handlers
        registerTimerHandlers(io, socket);
        registerChatHandlers(io, socket);

        // Handle disconnect
        socket.on("disconnect", () => {

            const userSockets = onlineUsers.get(userId);

            if (userSockets) {

                userSockets.delete(socket.id);

                // User is offline only when all connections are closed
                if (userSockets.size === 0) {

                    onlineUsers.delete(userId);

                    io.emit("presence:update", {
                        userId: Number(userId),
                        isOnline: false
                    });

                }

            }

            console.log("User disconnected:", userId);

        });

    });

    return io;
};

// Get Socket.IO instance
export const getIO = () => {

    if (!io) {
        throw new Error("Socket.IO is not initialized");
    }

    return io;
};
