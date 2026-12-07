import express from "express";
import { authMiddleware } from "../../../middleware/auth.middleware.js";
import { validateCreateTodo, validateDeleteTodo, validateGetAllTodos, validateTodoId, validateUpdateTodo } from "../validations/todo.validation.js";
import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.post("/", authMiddleware, validateCreateTodo, createTodo);
router.get("/", authMiddleware,validateGetAllTodos, getAllTodos);
router.get("/:id", authMiddleware,validateTodoId, getTodoById);
router.put("/:id", authMiddleware, validateUpdateTodo, updateTodo);
router.delete("/:id", authMiddleware, validateDeleteTodo, deleteTodo)

export default router;
