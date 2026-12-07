import express from "express";
import todoRoutes from "../modules/todo/routes/todo.routes.js";
import authRoutes from "../modules/auth/routes/auth.routes.js"

const router = express.Router();

router.use("/todos", todoRoutes);
router.use("/auth", authRoutes);

export default router;