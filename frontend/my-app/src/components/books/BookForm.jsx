"use client";

import { useState } from "react";

export default function BookForm({
  initialData = {
    title: "",
    author: "",
    tags: "",
    status: "Want to Read",
  },
  onSubmit,
  loading = false,
  buttonText = "Save Book",
}) {
  const [formData, setFormData] = useState({
    title: initialData.title,
    author: initialData.author,
    tags: Array.isArray(initialData.tags)
      ? initialData.tags.join(", ")
      : initialData.tags,
    status: initialData.status,
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.author.trim()) {
      return alert("Title and Author are required");
    }

    const payload = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-md p-6 space-y-5"
    >
      {/* Title */}
      <div>
        <label className="block mb-2 font-medium">
          Book Title
        </label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Atomic Habits"
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Author */}
      <div>
        <label className="block mb-2 font-medium">
          Author
        </label>

        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="James Clear"
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Tags */}
      <div>
        <label className="block mb-2 font-medium">
          Tags
        </label>

        <input
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="Self Help, Habit"
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <p className="text-xs text-gray-500 mt-1">
          Separate tags with comma (,)
        </p>
      </div>

      {/* Status */}
      <div>
        <label className="block mb-2 font-medium">
          Reading Status
        </label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option>Want to Read</option>
          <option>Reading</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? "Please Wait..." : buttonText}
      </button>
    </form>
  );
}