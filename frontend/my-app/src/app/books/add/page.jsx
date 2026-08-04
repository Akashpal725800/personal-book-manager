"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import ProtectedRoute from "@/components/common/ProtectedRoute";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

import BookForm from "@/components/books/BookForm";
import bookService from "@/services/book.service";

export default function AddBookPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleAddBook = async (bookData) => {
    try {
      setLoading(true);

      const res = await bookService.createBook(bookData);

      toast.success(res.message || "Book Added Successfully");

      router.push("/books");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add book"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-100">

        <DashboardHeader />

        <div className="max-w-3xl mx-auto p-8">

          <h1 className="text-3xl font-bold mb-6">
            Add New Book
          </h1>

          <BookForm
            onSubmit={handleAddBook}
            loading={loading}
            buttonText="Add Book"
          />

        </div>

      </main>
    </ProtectedRoute>
  );
}