import React, { useState } from "react";
import "./ForgotPassword.css";
import { forgotPassword } from "../services/authService";
import logo from "../assets/p1nova-logo.png";

function ForgotPassword({ onBack, onResetSent }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (loading) return;

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError("Username is required.");
      return;
    }

    try {
      setLoading(true);

      await forgotPassword(trimmedUsername);

      setSuccess(
        "Password reset instructions have been sent to your registered email."
      );

      if (onResetSent) {
        onResetSent();
      }
    } catch (forgotError) {
      console.error("Forgot password error:", forgotError);

      const message =
        forgotError?.message ||
        "Unable to process your request. Please try again.";

      if (
        message.includes("404") ||
        message.toLowerCase().includes("user not found")
      ) {
        setError("No account found with this username.");
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="forgot-password-page">
      <div
        className="forgot-background-pattern"
        aria-hidden="true"
      >
        <span className="forgot-pattern-dot forgot-pattern-dot-one" />
        <span className="forgot-pattern-dot forgot-pattern-dot-two" />

        <span className="forgot-pattern-circle forgot-pattern-circle-one" />
        <span className="forgot-pattern-circle forgot-pattern-circle-two" />

        <span className="forgot-pattern-line forgot-pattern-line-one" />
        <span className="forgot-pattern-line forgot-pattern-line-two" />
      </div>

      <section className="forgot-password-card">

        {/* Brand */}
        <div className="forgot-brand">
          <img
            src={logo}
            alt="P1NOVA"
            className="forgot-logo"
          />

          <div className="forgot-brand-line" />
        </div>

        {/* Heading */}
        <div className="forgot-heading">
          <div className="forgot-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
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
            Forgot <span>Password?</span>
          </h1>

          <p>
            Enter your username and we'll send password
            reset instructions to your registered email.
          </p>
        </div>

        {/* Form */}
        <form
          className="forgot-password-form"
          onSubmit={handleSubmit}
          noValidate
        >

          <div className="forgot-field">
            <label htmlFor="forgot-username">
              Username
            </label>

            <div className="forgot-input-wrapper">

              <span className="forgot-input-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 20c.5-3.2 3.2-5.5 7-5.5s6.5 2.3 7 5.5" />
                </svg>
              </span>

              <input
                id="forgot-username"
                name="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setError("");
                  setSuccess("");
                }}
                autoComplete="username"
                autoFocus
                disabled={loading}
              />

            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              className="forgot-message forgot-error"
              role="alert"
            >
              <span className="forgot-message-icon">!</span>
              <span>{error}</span>
            </div>
          )}

          {/* Success */}
          {success && (
            <div
              className="forgot-message forgot-success"
              role="status"
            >
              <span className="forgot-message-icon">✓</span>
              <span>{success}</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="forgot-submit-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="forgot-spinner" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Reset Instructions</span>
                <span className="forgot-submit-arrow">
                  →
                </span>
              </>
            )}
          </button>

        </form>

        {/* Back */}
        <button
          type="button"
          className="forgot-back-button"
          onClick={onBack}
          disabled={loading}
        >
          <span>←</span>
          <span>Back to Sign In</span>
        </button>

        {/* Footer */}
        <div className="forgot-footer">
          <span>P1NOVA</span>
          <span className="forgot-footer-dot">•</span>
          <span>Enterprise Resource Planning</span>
        </div>

      </section>
    </main>
  );
}

export default ForgotPassword;