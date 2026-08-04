"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import authService from "@/services/auth.service";
import useAuth from "@/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();

  const { login, user } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Already logged in
  useEffect(() => {
    if (user) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return toast.error("All fields are required");
    }

    try {
      setLoading(true);

      const res = await authService.login(formData);

      login(
        res.data.user,
        res.data.token
      );

      toast.success(res.message);

      router.push("/dashboard");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };
return (
  <main className="min-h-screen flex items-center justify-center px-4 
    bg-gradient-to-br from-indigo-200 via-blue-100 to-pink-200">

    <div className="
      w-full max-w-md 
      rounded-3xl 
      bg-white/80 
      backdrop-blur-xl 
      shadow-2xl 
      border border-white/50
      p-8
    ">

      <div className="text-center mb-8">

        <div className="
          mx-auto mb-4 
          w-16 h-16 
          rounded-full 
          bg-gradient-to-r from-blue-600 to-purple-600
          flex items-center justify-center
          text-white text-3xl font-bold
          shadow-lg
        ">
          📚
        </div>

        <h1 className="
          text-4xl 
          font-extrabold
          bg-gradient-to-r from-blue-600 to-purple-600
          bg-clip-text text-transparent
        ">
          Welcome Back
        </h1>

        <p className="text-gray-500 mt-2">
          Login to your account
        </p>

      </div>


      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="
              w-full rounded-xl 
              border border-gray-200
              bg-white/70
              p-3
              outline-none
              transition
              focus:ring-2 
              focus:ring-purple-500
              focus:border-purple-500
            "
          />

        </div>


        <div>

          <label className="block mb-2 text-sm font-semibold text-gray-700">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="
              w-full rounded-xl 
              border border-gray-200
              bg-white/70
              p-3
              outline-none
              transition
              focus:ring-2 
              focus:ring-purple-500
              focus:border-purple-500
            "
          />

        </div>


        <button
          disabled={loading}
          className="
            w-full
            rounded-xl
            py-3
            text-white
            font-bold
            text-lg
            bg-gradient-to-r 
            from-blue-600 
            via-purple-600 
            to-pink-600
            shadow-lg
            hover:scale-[1.02]
            transition-all
            duration-300
            disabled:opacity-60
          "
        >
          {loading ? "Logging in..." : "Login"}
        </button>


      </form>


      <p className="mt-7 text-center text-sm text-gray-600">

        Don't have an account?{" "}

        <span
          onClick={() => router.push("/register")}
          className="
            cursor-pointer 
            font-bold
            text-purple-600
            hover:text-blue-600
          "
        >
          Register
        </span>

      </p>


    </div>

  </main>
);
}