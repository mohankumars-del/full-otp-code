"use client";

// Used to provide the main reusable authentication interface
// Language: TypeScript (TSX)

import { useState } from "react";
import Login from "@/app/auth/Login";
import Signup from "@/app/auth/Signup";
import ForgotPassword from "@/app/auth/ForgotPassword";

export default function Home() {
  const [page, setPage] = useState<
    "login" | "signup" | "forgot"
  >("login");

  return (
    <main className="auth-page">
      {page === "login" && (
        <Login
          onSignup={() => setPage("signup")}
          onForgotPassword={() => setPage("forgot")}
        />
      )}

      {page === "signup" && (
        <Signup
          onLogin={() => setPage("login")}
        />
      )}

      {page === "forgot" && (
        <ForgotPassword
          onLogin={() => setPage("login")}
        />
      )}
    </main>
  );
}
