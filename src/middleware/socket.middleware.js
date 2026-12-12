
import { verifyAccessToken } from "../utils/token.js";

export const socketAuthMiddleware = (socket, next) => {
    try {
        // React: socket.handshake.auth.token
        // Postman: Authorization header
        const authToken = socket.handshake.auth?.token;

        const authHeader = socket.handshake.headers?.authorization;

        const token =
            authToken ||
            (authHeader?.startsWith("Bearer ")
                ? authHeader.split(" ")[1]
                : null);

        if (!token) {
            return next(new Error("Access token is required"));
        }

        const decoded = verifyAccessToken(token);

        socket.user = {
            id: Number(decoded.sub)
        };

        next();

    } catch (error) {
        console.log("Socket Authentication Error:", error.message);

        next(new Error("Invalid or expired access token"));
    }
};
