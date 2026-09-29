"use client";

// Used to provide reusable OTP-based password recovery
// Language: TypeScript (TSX)

import { useState } from "react";

type ForgotPasswordProps = {
  onLogin: () => void;
};

export default function ForgotPassword({
  onLogin,
}: ForgotPasswordProps) {
  const [identifier, setIdentifier] =
    useState("");

  const [otp, setOtp] =
    useState("");

  const [newPassword, setNewPassword] =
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

  async function resetPassword(
    event: React.FormEvent
  ) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!otpVerified) {
      setError(
        "Please verify OTP first"
      );
      return;
    }

    if (
      !newPassword ||
      !confirmPassword
    ) {
      setError(
        "Please enter the new password"
      );
      return;
    }

    if (newPassword.length < 8) {
      setError(
        "Password must be at least 8 characters long"
      );
      return;
    }

    if (
      newPassword !==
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
        "/api/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            identifier,
            newPassword,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Failed to reset password"
        );
        return;
      }

      setMessage(
        "Password reset successfully. You can now login."
      );

      setIdentifier("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
      setOtpSent(false);
      setOtpVerified(false);
    } catch (error) {
      console.error(error);

      setError(
        "Something went wrong while resetting the password"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-card">
      <h1>
        Forgot Password
      </h1>

      <p className="auth-subtitle">
        Reset your password using OTP
      </p>

      <form
        onSubmit={resetPassword}
      >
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
            {otpSent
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

        {otpVerified && (
          <>
            <label>
              New Password
            </label>

            <input
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(event) =>
                setNewPassword(
                  event.target.value
                )
              }
            />

            <label>
              Confirm New Password
            </label>

            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(
                  event.target.value
                )
              }
            />

            <button
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Resetting Password..."
                : "Reset Password"}
            </button>
          </>
        )}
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
        className="secondary-button"
        onClick={onLogin}
      >
        Back to Login
      </button>
    </div>
  );
}
