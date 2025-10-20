"use client";
import React from "react";
import { LogOut } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";

const Header = () => {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(logout());
    router.push("/login");
  }


  return (
    <div className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-semibold bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>

        <div className="flex items-center gap-4 sm:gap-6">
          {user ? (
            <div className="flex items-center gap-3 pl-3 border-l border-gray-200 dark:border-gray-700">
              <span className="text-gray-900 dark:text-gray-100 font-medium hidden sm:block">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:block">Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
