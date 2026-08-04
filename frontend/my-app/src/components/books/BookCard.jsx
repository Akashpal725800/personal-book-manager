"use client";

import { Pencil, Trash2, User, Tag } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BookCard({ book, onDelete }) {
  const router = useRouter();

  return (
    <div className="rounded-xl bg-white shadow-md border p-5 hover:shadow-lg transition">

      {/* Status */}
      <div className="flex justify-between items-center mb-4">

        <span className="text-xl font-bold">
          {book.title}
        </span>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold
          ${
            book.status === "Completed"
              ? "bg-green-100 text-green-700"
              : book.status === "Reading"
              ? "bg-blue-100 text-blue-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {book.status}
        </span>

      </div>

      {/* Author */}

      <div className="flex items-center gap-2 text-gray-600">

        <User size={18} />

        <span>{book.author}</span>

      </div>

      {/* Tags */}

      <div className="mt-4 flex flex-wrap gap-2">

        {book.tags?.map((tag, index) => (

          <span
            key={index}
            className="flex items-center gap-1 rounded-full bg-indigo-100 px-3 py-1 text-xs text-indigo-700"
          >

            <Tag size={12} />

            {tag}

          </span>

        ))}

      </div>

      {/* Footer */}

      <div className="mt-6 flex gap-3">

        <button
          onClick={() => router.push(`/books/edit/${book._id}`)}
          className="flex-1 flex justify-center items-center gap-2 rounded-lg bg-yellow-500 py-2 text-white hover:bg-yellow-600"
        >
          <Pencil size={16} />

          Edit
        </button>

        <button
          onClick={() => onDelete(book)}
          className="flex-1 flex justify-center items-center gap-2 rounded-lg bg-red-500 py-2 text-white hover:bg-red-600"
        >
          <Trash2 size={16} />

          Delete
        </button>

      </div>

    </div>
  );
}