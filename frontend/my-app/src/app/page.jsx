"use client";

import useAuth from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="p-10">
      <h1>Book Manager</h1>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}