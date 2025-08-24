"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Loading from "../../components/Loading";

export default function SignupPage() {
  const [emessage, setemessage] = useState<string>("");
  const username = useRef<HTMLInputElement | null>(null);
  const password = useRef<HTMLInputElement | null>(null);
  const [load, setload] = useState<boolean>(false);
  const router = useRouter();

  const signup = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setload(true);
    const uname = username.current?.value.trim() || "";
    const pass = password.current?.value.trim() || "";

    if (!uname || !pass) {
      setload(false);
      setemessage("Username and Password cannot be empty.");
      return;
    }
    if (uname.length < 6 || pass.length < 6) {
      setload(false);
      setemessage("Username and Password must be at least 6 characters long.");
      return;
    }

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BURL}/signup`, {
        username: uname,
        password: pass,
      });

      const { status, message } = res.data;

      if (status) {
        toast.success("Signup successful!");
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        setload(false);
        setemessage(message || "Signup failed. Please try again.");
      }
    } catch (error: any) {
      setload(false);
      setemessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setload(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('/images/predictionbg.png')] bg-cover bg-no-repeat bg-center">
      {load ? (
        <Loading />
      ) : (
        <div className="bg-white/10 text-white rounded-2xl shadow-lg p-8 w-full max-w-sm animate-slide-inr">
          <h2 className="text-2xl font-bold text-green-500 mb-6 text-center">
            Sign Up
          </h2>

          <form onSubmit={signup} className="flex flex-col space-y-4">
            <input
              type="text"
              ref={username}
              placeholder="Username"
              className="px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="password"
              ref={password}
              placeholder="Password"
              className="px-4 py-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold"
            >
              Sign Up
            </button>
          </form>
          <div className="text-center mt-2 text-red-600">{emessage}</div>
          <p className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-red-500 hover:underline">
              Login
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
