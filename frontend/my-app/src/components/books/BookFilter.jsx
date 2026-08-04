"use client";

import { Search } from "lucide-react";

export default function BookFilter({
  filters,
  setFilters,
  onSearch,
  onReset,
}) {
  return (
    <div className="mb-8 rounded-xl bg-white p-5 shadow">

      <div className="grid gap-4 md:grid-cols-4">

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by title..."
            value={filters.search}
            onChange={(e) =>
              setFilters({
                ...filters,
                search: e.target.value,
              })
            }
            className="w-full rounded-lg border py-2 pl-10 pr-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

        {/* Status */}

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({
              ...filters,
              status: e.target.value,
            })
          }
          className="rounded-lg border p-2 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Status</option>
          <option value="Want to Read">Want to Read</option>
          <option value="Reading">Reading</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Tag */}

        <input
          type="text"
          placeholder="Tag"
          value={filters.tag}
          onChange={(e) =>
            setFilters({
              ...filters,
              tag: e.target.value,
            })
          }
          className="rounded-lg border p-2 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Buttons */}

        <div className="flex gap-2">

          <button
            onClick={onSearch}
            className="flex-1 rounded-lg bg-indigo-600 py-2 text-white hover:bg-indigo-700"
          >
            Search
          </button>

          <button
            onClick={onReset}
            className="flex-1 rounded-lg bg-gray-200 py-2 hover:bg-gray-300"
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}