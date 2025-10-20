"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { loginSuccess } from "@/store/slices/authSlice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  async function mockLoginApi(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "admin@example.com" && password === "password") {
          resolve({
            user: { name: "Admin", email },
            token: "mock-token-123",
          });
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 700);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); 

    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }

    try {
    const { user, token } = await mockLoginApi(email, password);

    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }

    dispatch(loginSuccess({ user, token }));
    router.push("/");
    } catch (err) {
    setError(err.message);
    }

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">
          Sign In
        </h2>

        {error && (
          <div className="text-red-600 text-sm text-center mb-3">
            {error}
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-gray-900">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-400 rounded-md px-3 py-2 text-gray-900 placeholder-gray-600"
            placeholder="admin@example.com"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 text-gray-900">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-400 rounded-md px-3 py-2 text-gray-900 placeholder-gray-600"
            placeholder="password"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-2 rounded-md"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
