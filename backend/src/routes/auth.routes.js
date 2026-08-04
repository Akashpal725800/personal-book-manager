import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

// Register
router.post("/register", authController.register);

// Login
router.post("/login", authController.login);
router.post("/logout", authMiddleware, authController.logout);
export default router;