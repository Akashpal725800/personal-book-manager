import Book from "../models/Book.js";
import ApiError from "../utils/ApiError.js";

class BookService {

  // Create Book
  async createBook(data, userId) {

    const book = await Book.create({
      ...data,
      user: userId,
    });

    return book;
  }

  // Get All Books
  // Get All Books + Filter
async getBooks(userId, filters) {

  const query = {
    user: userId,
  };

  // Filter by Status
  if (filters.status) {
    query.status = filters.status;
  }

  // Filter by Tag
  if (filters.tag) {
    query.tags = {
      $in: [filters.tag],
    };
  }

  const books = await Book.find(query).sort({
    createdAt: -1,
  });

  return books;
}
  // Get Single Book
  async getBookById(id, userId) {

    const book = await Book.findOne({
      _id: id,
      user: userId,
    });

    if (!book) {
      throw new ApiError(404, "Book not found");
    }

    return book;
  }

  // Update Book
  async updateBook(id, userId, data) {

    const book = await Book.findOneAndUpdate(
      {
        _id: id,
        user: userId,
      },
      data,
      {
        new: true,
      }
    );

    if (!book) {
      throw new ApiError(404, "Book not found");
    }

    return book;
  }

  // Delete Book
  async deleteBook(id, userId) {

    const book = await Book.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!book) {
      throw new ApiError(404, "Book not found");
    }

    return;
  }
}

export default new BookService();