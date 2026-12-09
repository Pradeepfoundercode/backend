
import { Server } from "socket.io";

let io;

export const initSocket = (httpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: process.env.FRONTEND_URL || "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        // Send welcome event to connected client
        socket.emit("server:welcome", {
            message: "Socket connected successfully",
            socketId: socket.id
        });

        socket.on("disconnect", (reason) => {
            console.log("User disconnected:", socket.id, reason);
        });
    });

    return io;
};

// Access Socket.IO instance from other files
export const getIO = () => {
    if (!io) {
        throw new Error("Socket.IO is not initialized");
    }

    return io;
};
