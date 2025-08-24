"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Loading from "../../components/Loading";

export default function Login() {
  const [emessage, setemessage] = useState<string>("");
  const username = useRef<HTMLInputElement | null>(null);
  const password = useRef<HTMLInputElement | null>(null);
  const [load, setload] = useState<boolean>(false);
  const router = useRouter();
  const login = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setload(true);
    const uname = username.current?.value.trim() || "";
    const pass = password.current?.value.trim() || "";

    if (!uname || !pass) {
      setload(false);
      setemessage("Username and Password cannot be empty.");
      return;
    }
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BURL}/login`, {
        username: uname,
        password: pass,
      });

      const { status, message,token} = res.data;

      if (status) {
        sessionStorage.setItem("token",token);
        router.push("/");
      } else {
        setload(false);
        setemessage(message || "Login failed. Please try again.");
      }
    } catch (error: any) {
      setload(false);
      setemessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setload(false);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('/images/predictionbg.png')] bg-cover bg-no-repeat bg-center ">
      {load ? (
        <Loading />
      ) : (
        <div className="bg-white/10 text-white rounded-2xl shadow-lg p-8 w-full max-w-sm animate-slide-in">
          <h2 className="text-2xl font-bold text-green-500 mb-6 text-center">
            Login
          </h2>

          <form onSubmit={login} className="flex flex-col space-y-4">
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
              Login
            </button>
          </form>
          <div className="text-center mt-2 text-red-600">{emessage}</div>
          <p className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link href="/signup" className="text-red-500 hover:underline">
              Create New Account
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
