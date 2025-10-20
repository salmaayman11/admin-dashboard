"use client";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { loginSuccess } from "@/store/slices/authSlice";

export default function Protected({ children }) {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      dispatch(loginSuccess({ user: JSON.parse(userData), token }));
    } else if (!user) {
      router.push("/login");
    }
  }, []);

  if (!user && (!localStorage.getItem("token") || !localStorage.getItem("user"))) return null;
  return <>{children}</>;
}
