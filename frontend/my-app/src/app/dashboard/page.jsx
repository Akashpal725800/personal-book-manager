"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import API from "@/lib/axios";

import ProtectedRoute from "@/components/common/ProtectedRoute";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCard from "@/components/dashboard/StatsCard";
import BookTable from "@/components/dashboard/BookTable";

export default function DashboardPage() {

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {

      const res = await API.get("/dashboard");

      setDashboard(res.data.data);

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Failed to fetch dashboard"
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <ProtectedRoute>

      <main className="min-h-screen bg-slate-100">

        <DashboardHeader />

        <div className="max-w-7xl mx-auto p-8">

          {loading ? (

            <h2>Loading...</h2>

          ) : (

            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                <StatsCard
                  title="Total Books"
                  value={dashboard.totalBooks}
                  color="text-black"
                />

                <StatsCard
                  title="Want To Read"
                  value={dashboard.wantToRead}
                  color="text-yellow-500"
                />

                <StatsCard
                  title="Reading"
                  value={dashboard.reading}
                  color="text-blue-500"
                />

                <StatsCard
                  title="Completed"
                  value={dashboard.completed}
                  color="text-green-600"
                />

              </div>

              <div className="mt-10">

                <BookTable books={dashboard.books} />

              </div>

            </>

          )}

        </div>

      </main>

    </ProtectedRoute>
  );
}