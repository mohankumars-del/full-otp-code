"use client";

// Used to provide reusable signup with email/mobile OTP verification
// Language: TypeScript (TSX)

import { useState } from "react";

type SignupProps = {
  onLogin: () => void;
};

export default function Signup({
  onLogin,
}: SignupProps) {
  const [username, setUsername] =
    useState("");

  const [identifier, setIdentifier] =
    useState("");

  const [otp, setOtp] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [otpSent, setOtpSent] =
    useState(false);

  const [otpVerified, setOtpVerified] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function sendOTP() {
    setMessage("");
    setError("");

    if (!identifier) {
      setError(
        "Please enter email or mobile number"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            identifier,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Failed to send OTP"
        );
        return;
      }

      setOtpSent(true);

      setMessage(
        "OTP sent successfully. Check the server console during development."
      );
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong while sending OTP"
      );
    } finally {
      setLoading(false);
    }
  }

  async function verifyOTP() {
    setMessage("");
    setError("");

    if (!otp) {
      setError(
        "Please enter OTP"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            identifier,
            otp,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Invalid OTP"
        );
        return;
      }

      setOtpVerified(true);

      setMessage(
        "OTP verified successfully"
      );
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong while verifying OTP"
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup(
    event: React.FormEvent
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (
      !username ||
      !identifier ||
      !password ||
      !confirmPassword
    ) {
      setError(
        "Please fill all required fields"
      );
      return;
    }

    if (!otpVerified) {
      setError(
        "Please verify OTP first"
      );
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must be at least 8 characters long"
      );
      return;
    }

    if (
      password !==
      confirmPassword
    ) {
      setError(
        "Passwords do not match"
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/signup",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            username,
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
            "Signup failed"
        );
        return;
      }

      setMessage(
        "Account created successfully. You can now login."
      );

      setUsername("");
      setIdentifier("");
      setOtp("");
      setPassword("");
      setConfirmPassword("");
      setOtpSent(false);
      setOtpVerified(false);
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong during signup"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>
        Create Account
      </h1>

      <p className="auth-subtitle">
        Create an account using email
        or mobile OTP
      </p>

      <form
        onSubmit={handleSignup}
      >
        <label>
          Username
        </label>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(event) =>
            setUsername(
              event.target.value
            )
          }
        />

        <label>
          Email or Mobile
        </label>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter email or mobile"
            value={identifier}
            onChange={(event) => {
              setIdentifier(
                event.target.value
              );
              setOtpSent(false);
              setOtpVerified(false);
            }}
          />

          <button
            type="button"
            onClick={sendOTP}
            disabled={
              loading ||
              otpVerified
            }
          >
            {otpVerified
              ? "Verified"
              : otpSent
              ? "Resend OTP"
              : "Send OTP"}
          </button>
        </div>

        {otpSent &&
          !otpVerified && (
            <>
              <label>
                OTP
              </label>

              <div className="input-row">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  maxLength={6}
                  onChange={(event) =>
                    setOtp(
                      event.target.value
                    )
                  }
                />

                <button
                  type="button"
                  onClick={
                    verifyOTP
                  }
                  disabled={loading}
                >
                  Verify
                </button>
              </div>
            </>
          )}

        <label>
          Password
        </label>

        <input
          type="password"
          placeholder="Minimum 8 characters"
          value={password}
          onChange={(event) =>
            setPassword(
              event.target.value
            )
          }
        />

        <label>
          Confirm Password
        </label>

        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(event) =>
            setConfirmPassword(
              event.target.value
            )
          }
        />

        <button
          type="submit"
          disabled={
            loading ||
            !otpVerified
          }
        >
          {loading
            ? "Creating Account..."
            : "Create Account"}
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

      <div className="separator">
        <span>
          Already have an account?
        </span>
      </div>

      <button
        type="button"
        className="secondary-button"
        onClick={onLogin}
      >
        Login
      </button>
    </div>
  );
}
