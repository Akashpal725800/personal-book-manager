"use client";

export default function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  loading = false,
  title = "Delete Book",
  message = "Are you sure you want to delete this book?",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        {/* Header */}
        <h2 className="text-2xl font-bold text-red-600">
          {title}
        </h2>

        {/* Message */}
        <p className="mt-3 text-gray-600">
          {message}
        </p>

        {/* Buttons */}
        <div className="mt-8 flex justify-end gap-4">

          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-gray-300 px-5 py-2 hover:bg-gray-100 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>
  );
}