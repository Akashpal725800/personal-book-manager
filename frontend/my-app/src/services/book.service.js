import API from "@/lib/axios";

class BookService {
  // Get All Books
  async getBooks(filters = {}) {
    const response = await API.get("/books", {
      params: filters,
    });

    return response.data;
  }

  // Get Single Book
  async getBook(id) {
    const response = await API.get(`/books/${id}`);

    return response.data;
  }

  // Create Book
  async createBook(bookData) {
    const response = await API.post("/books", bookData);

    return response.data;
  }

  // Update Book
  async updateBook(id, bookData) {
    const response = await API.put(`/books/${id}`, bookData);

    return response.data;
  }

  // Delete Book
  async deleteBook(id) {
    const response = await API.delete(`/books/${id}`);

    return response.data;
  }
}

const bookService = new BookService();

export default bookService;