import express from "express";
import { validateLogin, validateRegister } from "../validation/auth.validations.js";
import { getProfile, getUsers, login, register } from "../controller/auth.controller.js";
import { authMiddleware } from "../../../middleware/auth.middleware.js";



const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/profile", authMiddleware, getProfile);




router.get("/users", authMiddleware, getUsers);

export default router;