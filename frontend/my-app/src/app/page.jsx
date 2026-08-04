"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  if (user) return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-10 text-center w-[420px]">
        <h1 className="text-4xl font-bold text-blue-600">
          📚 Book Manager
        </h1>

        <p className="mt-4 text-gray-600">
          Organize your books easily and track your reading journey.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <Link
            href="/login"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}