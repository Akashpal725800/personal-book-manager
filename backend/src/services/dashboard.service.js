import Book from "../models/Book.js";

class DashboardService {
  async getDashboard(userId) {
    // Get all books of logged in user
    const books = await Book.find({ user: userId }).sort({
      createdAt: -1,
    });

    // Count by status
    const totalBooks = books.length;

    const wantToRead = books.filter(
      (book) => book.status === "Want to Read"
    ).length;

    const reading = books.filter(
      (book) => book.status === "Reading"
    ).length;

    const completed = books.filter(
      (book) => book.status === "Completed"
    ).length;

    return {
      totalBooks,
      wantToRead,
      reading,
      completed,
      books,
    };
  }
}

export default new DashboardService();