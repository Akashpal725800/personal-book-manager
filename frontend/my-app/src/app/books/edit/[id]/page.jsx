"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import ProtectedRoute from "@/components/common/ProtectedRoute";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

import BookForm from "@/components/books/BookForm";
import bookService from "@/services/book.service";

export default function EditBookPage() {
  const { id } = useParams();

  const router = useRouter();

  const [book, setBook] = useState(null);

  const [loading, setLoading] = useState(false);

  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    fetchBook();
  }, []);

  async function fetchBook() {
    try {
      const res = await bookService.getBook(id);

      setBook(res.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Book not found"
      );

      router.push("/books");
    } finally {
      setPageLoading(false);
    }
  }

  const handleUpdateBook = async (bookData) => {
    try {
      setLoading(true);

      const res = await bookService.updateBook(id, bookData);

      toast.success(res.message || "Book Updated Successfully");

      router.push("/books");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Update Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-100">

        <DashboardHeader />

        <div className="max-w-3xl mx-auto p-8">

          <h1 className="text-3xl font-bold mb-6">
            Edit Book
          </h1>

          <BookForm
            initialData={book}
            onSubmit={handleUpdateBook}
            loading={loading}
            buttonText="Update Book"
          />

        </div>

      </main>
    </ProtectedRoute>
  );
}