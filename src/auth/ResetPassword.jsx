import React, { useState } from "react";
import "./ResetPassword.css";
import { resetPassword } from "../services/authService";
import logo from "../assets/p1nova-logo.png";

function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const getResetToken = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("token");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (loading) return;

    const token = getResetToken();

    if (!token) {
      setError("Invalid or missing password reset link.");
      return;
    }

    if (!newPassword) {
      setError("New password is required.");
      return;
    }

    if (!confirmPassword) {
      setError("Please confirm your new password.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await resetPassword(token, newPassword);

      setSuccess(
        "Password reset successfully. You can now sign in with your new password."
      );

      setNewPassword("");
      setConfirmPassword("");
    } catch (resetError) {
      console.error("Reset password error:", resetError);

      const message =
        resetError?.message ||
        "Unable to reset your password. Please try again.";

      const normalizedMessage = message.toLowerCase();

      if (
        normalizedMessage.includes("expired") ||
        normalizedMessage.includes("invalid reset token") ||
        normalizedMessage.includes("already been used")
      ) {
        setError(message);
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    window.location.href = "/";
  };

  return (
    <main className="reset-password-page">

      <section className="reset-password-card">

        {/* Version */}
        <div className="reset-version">
          V1.0.0
        </div>

        {/* Brand */}
        <div className="reset-brand">
          <img
            src={logo}
            alt="P1NOVA"
            className="reset-logo"
          />

          <div className="reset-brand-line" />
        </div>

        {/* Heading */}
        <div className="reset-heading">

          <div className="reset-icon">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="10"
                width="16"
                height="10"
                rx="2"
              />

              <path d="M8 10V7a4 4 0 0 1 8 0v3" />

              <path d="M12 14v2" />
            </svg>
          </div>

          <h1>
            Reset <span>Password</span>
          </h1>

          <p>
            Create a new password for your
            P1NOVA ERP account.
          </p>

        </div>

        {/* Form */}
        <form
          className="reset-password-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* New Password */}
          <div className="reset-field">

            <label htmlFor="reset-new-password">
              New Password
            </label>

            <div className="reset-input-wrapper">

              <span className="reset-input-icon">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="5"
                    y="10"
                    width="14"
                    height="10"
                    rx="2"
                  />

                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </span>

              <input
                id="reset-new-password"
                name="newPassword"
                type={
                  showNewPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your new password"
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setError("");
                  setSuccess("");
                }}
                autoComplete="new-password"
                autoFocus
                disabled={loading}
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowNewPassword(
                    (current) => !current
                  )
                }
                disabled={loading}
              >
                {showNewPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          {/* Confirm Password */}
          <div className="reset-field">

            <label htmlFor="reset-confirm-password">
              Confirm Password
            </label>

            <div className="reset-input-wrapper">

              <span className="reset-input-icon">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect
                    x="5"
                    y="10"
                    width="14"
                    height="10"
                    rx="2"
                  />

                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              </span>

              <input
                id="reset-confirm-password"
                name="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  setError("");
                  setSuccess("");
                }}
                autoComplete="new-password"
                disabled={loading}
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    (current) => !current
                  )
                }
                disabled={loading}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>


          {/* Error */}
          {error && (
            <div
              className="reset-message reset-error"
              role="alert"
            >
              <span className="reset-message-icon">
                !
              </span>

              <span>{error}</span>
            </div>
          )}


          {/* Success */}
          {success && (
            <div
              className="reset-message reset-success"
              role="status"
            >
              <span className="reset-message-icon">
                ✓
              </span>

              <span>{success}</span>
            </div>
          )}


          {/* Submit */}
          <button
            type="submit"
            className="reset-submit-button"
            disabled={loading || Boolean(success)}
          >
            {loading ? (
              <>
                <span className="reset-spinner" />
                <span>Resetting...</span>
              </>
            ) : (
              <>
                <span>Reset Password</span>

                <span className="reset-submit-arrow">
                  →
                </span>
              </>
            )}
          </button>

        </form>


        {/* Back */}
        <button
          type="button"
          className="reset-back-button"
          onClick={handleBackToLogin}
          disabled={loading}
        >
          <span>←</span>
          <span>Back to Sign In</span>
        </button>


        {/* Footer */}
        <div className="reset-footer">

          <span>P1NOVA</span>

          <span className="reset-footer-dot">
            •
          </span>

          <span>
            Enterprise Resource Planning
          </span>

        </div>

      </section>

    </main>
  );
}

export default ResetPassword;