"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, User, Mail, Lock } from "lucide-react";

import authService from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();


    if (!formData.name.trim()) {
      return toast.error("Name is required");
    }

    if (!formData.email.trim()) {
      return toast.error("Email is required");
    }

    if (formData.password.length < 6) {
      return toast.error(
        "Password must be at least 6 characters"
      );
    }


    try {
      setLoading(true);

      const res = await authService.register(formData);

      toast.success(res.message || "Account created successfully");

      router.push("/login");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };


 return (
  <main
    className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-indigo-500
      via-purple-500
      to-pink-500
      px-4
      py-10
    "
  >

    <div
      className="
        w-full
        max-w-md
        bg-white/90
        backdrop-blur-xl
        rounded-3xl
        shadow-2xl
        border
        border-white/40
        p-8
      "
    >


      {/* Header */}

      <div className="text-center mb-8">

        <div
          className="
            mx-auto
            w-20
            h-20
            rounded-full
            bg-gradient-to-br
            from-indigo-500
            to-purple-600
            flex
            items-center
            justify-center
            mb-5
            shadow-lg
          "
        >
          <User
            size={38}
            className="text-white"
          />
        </div>


        <h1
          className="
            text-3xl
            font-extrabold
            bg-gradient-to-r
            from-indigo-600
            to-purple-600
            bg-clip-text
            text-transparent
          "
        >
          Create Account
        </h1>


        <p className="text-gray-500 mt-3">
          Start managing your personal book collection 📚
        </p>

      </div>




      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >


        {/* Name */}

        <div>

          <label className="text-sm font-semibold text-gray-700">
            Full Name
          </label>


          <div className="relative mt-2">

            <User
              size={20}
              className="
                absolute
                left-3
                top-3.5
                text-indigo-400
              "
            />


            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-10
                py-3
                outline-none
                transition
                focus:bg-white
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />

          </div>

        </div>




        {/* Email */}

        <div>

          <label className="text-sm font-semibold text-gray-700">
            Email Address
          </label>


          <div className="relative mt-2">

            <Mail
              size={20}
              className="
                absolute
                left-3
                top-3.5
                text-indigo-400
              "
            />


            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-10
                py-3
                outline-none
                transition
                focus:bg-white
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />

          </div>

        </div>





        {/* Password */}

        <div>

          <label className="text-sm font-semibold text-gray-700">
            Password
          </label>


          <div className="relative mt-2">


            <Lock
              size={20}
              className="
                absolute
                left-3
                top-3.5
                text-indigo-400
              "
            />


            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              className="
                w-full
                rounded-xl
                border
                border-gray-200
                bg-gray-50
                px-10
                pr-12
                py-3
                outline-none
                transition
                focus:bg-white
                focus:border-indigo-500
                focus:ring-4
                focus:ring-indigo-100
              "
            />



            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="
                absolute
                right-3
                top-3
                text-gray-400
                hover:text-indigo-600
                transition
              "
            >

              {
                showPassword
                ?
                <EyeOff size={20}/>
                :
                <Eye size={20}/>
              }

            </button>


          </div>

        </div>





        {/* Button */}

        <button
          disabled={loading}
          className="
            w-full
            rounded-xl
            bg-gradient-to-r
            from-indigo-600
            via-purple-600
            to-pink-600
            text-white
            py-3
            font-bold
            shadow-lg
            hover:shadow-xl
            hover:scale-[1.02]
            active:scale-95
            transition
            disabled:opacity-60
          "
        >

          {
            loading
            ?
            "Creating Account..."
            :
            "Create Account "
          }


        </button>


      </form>





      <div
        className="
          text-center
          mt-7
          text-sm
          text-gray-600
        "
      >

        Already have an account?


        <button
          onClick={() => router.push("/login")}
          className="
            ml-2
            font-bold
            text-indigo-600
            hover:text-purple-600
            hover:underline
          "
        >
          Login
        </button>


      </div>


    </div>
  </main>
);
}