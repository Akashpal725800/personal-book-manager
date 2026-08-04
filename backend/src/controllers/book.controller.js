import bookService from "../services/book.service.js";
import ApiResponse from "../utils/ApiResponse.js";

class BookController {

  async createBook(req, res, next) {
    try {

      const book = await bookService.createBook(
        req.body,
        req.user._id
      );

      res
        .status(201)
        .json(new ApiResponse(201, "Book added successfully", book));

    } catch (error) {
      next(error);
    }
  }

 async getBooks(req, res, next) {
  try {

    const books = await bookService.getBooks(
      req.user._id,
      req.query
    );

    res.json(
      new ApiResponse(
        200,
        "Books fetched successfully",
        books
      )
    );

  } catch (error) {
    next(error);
  }
}

  async getBook(req, res, next) {
    try {

      const book = await bookService.getBookById(
        req.params.id,
        req.user._id
      );

      res.json(
        new ApiResponse(200, "Book fetched successfully", book)
      );

    } catch (error) {
      next(error);
    }
  }

  async updateBook(req, res, next) {
    try {

      const book = await bookService.updateBook(
        req.params.id,
        req.user._id,
        req.body
      );

      res.json(
        new ApiResponse(200, "Book updated successfully", book)
      );

    } catch (error) {
      next(error);
    }
  }

  async deleteBook(req, res, next) {
    try {

      await bookService.deleteBook(
        req.params.id,
        req.user._id
      );

      res.json(
        new ApiResponse(200, "Book deleted successfully")
      );

    } catch (error) {
      next(error);
    }
  }
}

export default new BookController();