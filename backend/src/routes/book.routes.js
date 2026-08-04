import { Router } from "express";
import bookController from "../controllers/book.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

// All Book Routes are Protected
router.use(authMiddleware);

// Create Book
router.post("/", bookController.createBook);

// Get All Books
router.get("/", bookController.getBooks);

// Get Single Book
router.get("/:id", bookController.getBook);

// Update Book
router.put("/:id", bookController.updateBook);

// Delete Book
router.delete("/:id", bookController.deleteBook);

export default router;