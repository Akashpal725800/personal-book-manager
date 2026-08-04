"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import ProtectedRoute from "@/components/common/ProtectedRoute";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

import BookCard from "@/components/books/BookCard";
import BookFilter from "@/components/books/BookFilter";
import DeleteModal from "@/components/books/DeleteModal";
import bookService from "@/services/book.service";

export default function BooksPage() {
  const router = useRouter();

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBook, setSelectedBook] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    tag: "",
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  // =====================
  // Fetch Books
  // =====================

  async function fetchBooks(filterData = filters) {
    try {
      setLoading(true);

      const params = {};

      if (filterData.search)
        params.search = filterData.search;

      if (filterData.status)
        params.status = filterData.status;

      if (filterData.tag)
        params.tag = filterData.tag;

      const res = await bookService.getBooks(params);

      setBooks(res.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to fetch books"
      );
    } finally {
      setLoading(false);
    }
  }

  // =====================
  // Search
  // =====================

  const handleSearch = () => {
    fetchBooks(filters);
  };

  // =====================
  // Reset
  // =====================

  const handleReset = () => {
    const reset = {
      search: "",
      status: "",
      tag: "",
    };

    setFilters(reset);

    fetchBooks(reset);
  };

  // =====================
  // Delete
  // =====================

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);

      await bookService.deleteBook(selectedBook._id);

      toast.success("Book Deleted");

      setDeleteOpen(false);

      fetchBooks();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete Failed"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-100">

        <DashboardHeader />

        <div className="max-w-7xl mx-auto p-8">

          {/* Heading */}

          <div className="mb-8 flex justify-between items-center">

            <div>
              <h1 className="text-3xl font-bold">
                My Books
              </h1>

              <p className="text-gray-500">
                Manage your personal library
              </p>
            </div>

            <button
              onClick={() =>
                router.push("/books/add")
              }
              className="rounded-lg bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              + Add Book
            </button>

          </div>

          {/* Filter */}

          <BookFilter
            filters={filters}
            setFilters={setFilters}
            onSearch={handleSearch}
            onReset={handleReset}
          />

          {/* Loading */}

          {loading ? (
            <div className="text-center py-16">

              Loading Books...

            </div>
          ) : books.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center shadow">

              <h2 className="text-2xl font-bold">

                No Books Found

              </h2>

            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {books.map((book) => (
                <BookCard
                  key={book._id}
                  book={book}
                  onDelete={(book) => {
                    setSelectedBook(book);
                    setDeleteOpen(true);
                  }}
                />
              ))}

            </div>
          )}

        </div>

        {/* Delete Modal */}

        <DeleteModal
          isOpen={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={handleDelete}
          loading={deleteLoading}
          title="Delete Book"
          message={`Are you sure you want to delete "${selectedBook?.title}" ?`}
        />

      </main>
    </ProtectedRoute>
  );
}