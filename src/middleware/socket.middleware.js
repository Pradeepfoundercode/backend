
import { verifyAccessToken } from "../utils/token.js";

export const socketAuthMiddleware = (socket, next) => {
    try {
        const token = socket.handshake.auth?.token;

        if (!token) {
            return next(new Error("Access token is required"));
        }

        const decoded = verifyAccessToken(token);

        socket.user = {
            id: Number(decoded.sub)
        };

        next();

    } catch (error) {
        next(new Error("Invalid or expired access token"));
    }
};
