import { Router } from "express";
import dashboardController from "../controllers/dashboard.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

// Protect Dashboard Route
router.use(authMiddleware);

// Dashboard API
router.get("/", dashboardController.getDashboard);

export default router;