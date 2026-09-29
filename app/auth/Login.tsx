"use client";

// Used to provide reusable email/mobile and password login
// Language: TypeScript (TSX)

import { useState } from "react";

type LoginProps = {
  onSignup: () => void;
  onForgotPassword: () => void;
};

export default function Login({
  onSignup,
  onForgotPassword,
}: LoginProps) {
  const [identifier, setIdentifier] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin(
    event: React.FormEvent
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!identifier || !password) {
      setError(
        "Please enter email/mobile and password"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            identifier,
            password,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Login failed"
        );
        return;
      }

      setMessage(
        "Login successful"
      );

      console.log(
        "Logged-in user:",
        data.user
      );
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong during login"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>Login</h1>

      <p className="auth-subtitle">
        Login using your email or mobile
        number
      </p>

      <form
        onSubmit={handleLogin}
      >
        <label>
          Email or Mobile
        </label>

        <input
          type="text"
          placeholder="Enter email or mobile"
          value={identifier}
          onChange={(event) =>
            setIdentifier(
              event.target.value
            )
          }
        />

        <label>
          Password
        </label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) =>
            setPassword(
              event.target.value
            )
          }
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>
      </form>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      <button
        type="button"
        className="link-button"
        onClick={
          onForgotPassword
        }
      >
        Forgot Password?
      </button>

      <div className="separator">
        <span>
          Don't have an account?
        </span>
      </div>

      <button
        type="button"
        className="secondary-button"
        onClick={onSignup}
      >
        Create Account
      </button>
    </div>
  );
}
