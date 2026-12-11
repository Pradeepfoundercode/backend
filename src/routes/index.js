import express from "express";
import todoRoutes from "../modules/todo/routes/todo.routes.js";
import authRoutes from "../modules/auth/routes/auth.routes.js"
import chatRoutes from "../modules/chat/routes/chat.routes.js"

const router = express.Router();

router.use("/todos", todoRoutes);
router.use("/auth", authRoutes);
router.use("/chat", chatRoutes);

export default router;