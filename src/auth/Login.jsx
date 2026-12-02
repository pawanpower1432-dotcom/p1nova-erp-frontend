import React, { useState } from "react";
import "./Login.css";
import { login } from "../services/authService";
import ForgotPassword from "./ForgotPassword";
import logo from "../assets/p1nova-logo.png";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [forgotMode, setForgotMode] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (loading) return;

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError("Username is required.");
      return;
    }

    if (!password) {
      setError("Password is required.");
      return;
    }

    try {
      setLoading(true);

      const data = await login(trimmedUsername, password);

      if (!data?.accessToken || !data?.refreshToken) {
        throw new Error("Invalid authentication response.");
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      if (
        data.employeeId !== null &&
        data.employeeId !== undefined
      ) {
        localStorage.setItem(
          "employeeId",
          String(data.employeeId)
        );
      } else {
        localStorage.removeItem("employeeId");
      }

      if (data.role) {
        const normalizedRole = String(data.role)
          .toUpperCase()
          .replace(/^ROLE_/, "")
          .trim();

        localStorage.setItem("role", normalizedRole);
      }

      localStorage.setItem("username", trimmedUsername);

      localStorage.setItem(
        "mustChangePassword",
        String(Boolean(data.mustChangePassword))
      );

      setPassword("");

      if (onLogin) {
        onLogin({
          mustChangePassword: Boolean(
            data.mustChangePassword
          ),
        });
      }
    } catch (loginError) {
      console.error("Login error:", loginError);

      const errorMessage =
        loginError?.message ||
        "Unable to sign in. Please try again.";

      const normalizedError = errorMessage.toLowerCase();

      if (
        errorMessage.includes("401") ||
        errorMessage.includes("400") ||
        normalizedError.includes("invalid username") ||
        normalizedError.includes("invalid password")
      ) {
        setError("Invalid username or password.");
      } else {
        setError(errorMessage);
      }

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("employeeId");
      localStorage.removeItem("role");
      localStorage.removeItem("username");
      localStorage.removeItem("mustChangePassword");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setError("");
    setForgotMode(true);
  };

  const handleBackToLogin = () => {
    setForgotMode(false);
    setError("");
  };

  return (
    <main className="login-page">

      {/* ================= BACKGROUND ================= */}

      <div
        className="login-background-pattern"
        aria-hidden="true"
      >
        <span className="login-pattern-dot login-pattern-dot-one" />
        <span className="login-pattern-dot login-pattern-dot-two" />

        <span className="login-pattern-circle login-pattern-circle-one" />
        <span className="login-pattern-circle login-pattern-circle-two" />

        <span className="login-pattern-line login-pattern-line-one" />
        <span className="login-pattern-line login-pattern-line-two" />
      </div>

      <section className="login-shell">

        {/* ================= BRAND PANEL ================= */}

        <section className="login-brand-panel">

          <div className="brand-panel-header">

            <div className="brand-logo-wrapper">
              <img
                src={logo}
                alt="P1NOVA"
                className="brand-logo"
              />
            </div>

            <div className="brand-top-label">
              <span>ENTERPRISE TECHNOLOGY</span>
              <span className="brand-dot" ></span>
              <span>DIGITAL INNOVATION</span>
              <span className="brand-dot" ></span>
              <span>BUSINESS GROWTH</span>
            </div>

          </div>

          <div className="brand-panel-content">

            <div className="brand-accent-line" />

            

            <h1 className="brand-title">
              Built for Business
              <br/>
              <span>Designed for the Future</span>
            </h1>

            <p className="brand-description">
              Enabling organizations to operate smarter, connect seamlessly and scale confidently through integrated enterprise platforms and intelligent digital sloutions.
            </p>

            <div className="brand-feature-grid">

              {/* Analytics */}
              <div className="brand-feature-card">

                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 19V10" />
                    <path d="M10 19V5" />
                    <path d="M16 19v-8" />
                    <path d="M22 19V3" />
                  </svg>
                </div>

                <h3>Analytics</h3>

                <p>
                  Data Driven
                  <br />
                  Decisions
                </p>

              </div>

              {/* People */}
              <div className="brand-feature-card">

                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3 20c.5-3.2 3.2-5.5 7-5.5s6.5 2.3 7 5.5" />
                    <path d="M16 5.5a3 3 0 0 1 0 5.8" />
                    <path d="M18 14c1.8.7 3 2.3 3 4.5" />
                  </svg>
                </div>

                <h3>People</h3>

                <p>
                  Empower
                  <br />
                  Your Team
                </p>

              </div>

              {/* Process */}
              <div className="brand-feature-card">

                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.5-1H6v-2.6h.5A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5H15v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1V14h-.1a1.7 1.7 0 0 0-1.5 1Z" />
                  </svg>
                </div>

                <h3>Process</h3>

                <p>
                  Simplify
                  <br />
                  Operations
                </p>

              </div>

              {/* Growth */}
              <div className="brand-feature-card">

                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 17 10 11l4 4 6-8" />
                    <path d="M15 7h5v5" />
                  </svg>
                </div>

                <h3>Growth</h3>

                <p>
                  Build a
                  <br />
                  Better Tomorrow
                </p>

              </div>

            </div>

          </div>

          <div className="brand-panel-footer">
            <span>© 2026 P1NOVA</span>
            <span>
              TECHNOLOGY FOR A BRIGHTER TOMORROW
            </span>
          </div>

        </section>

        {/* ================= FORM PANEL ================= */}

        <section className="login-form-panel">

          <div className="login-form-container">

            <div className="login-version">
              V1.0.0
            </div>

            {!forgotMode && (
              <div className="login-form-brand">
                <img
                  src={logo}
                  alt="P1NOVA"
                  className="login-form-logo"
                />
              </div>
            )}

            {!forgotMode ? (

              /* ================= LOGIN ================= */

              <>
                <div className="login-heading">

                  <h2>
                    Welcome <span>Back</span>
                  </h2>

                  <p>
                    Sign in to your ERP account
                  </p>

                </div>

                <form
                  className="login-form"
                  onSubmit={handleLogin}
                  noValidate
                >

                  {/* Username */}

                  <div className="login-field">

                    <label htmlFor="login-username">
                      Username
                    </label>

                    <div className="login-input-wrapper">

                      <span className="login-input-icon">
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            cx="12"
                            cy="8"
                            r="3.5"
                          />
                          <path d="M5 20c.5-3.2 3.2-5.5 7-5.5s6.5 2.3 7 5.5" />
                        </svg>
                      </span>

                      <input
                        id="login-username"
                        name="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(event) => {
                          setUsername(event.target.value);

                          if (error) {
                            setError("");
                          }
                        }}
                        autoComplete="username"
                        autoFocus
                        disabled={loading}
                      />

                    </div>

                  </div>

                  {/* Password */}

                  <div className="login-field">

                    <label htmlFor="login-password">
                      Password
                    </label>

                    <div className="login-input-wrapper">

                      <span className="login-input-icon">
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
                        id="login-password"
                        name="password"
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);

                          if (error) {
                            setError("");
                          }
                        }}
                        autoComplete="current-password"
                        disabled={loading}
                      />

                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() =>
                          setShowPassword(
                            (current) => !current
                          )
                        }
                        disabled={loading}
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword
                          ? "Hide"
                          : "Show"}
                      </button>

                    </div>

                  </div>

                  {/* Forgot Password */}

                  <div className="login-options">

                    <button
                      type="button"
                      className="forgot-password-button"
                      onClick={handleForgotPassword}
                      disabled={loading}
                    >
                      Forgot password?
                    </button>

                  </div>

                  {/* Error */}

                  {error && (
                    <div
                      className="login-error"
                      role="alert"
                    >
                      <span className="login-error-icon">
                        !
                      </span>

                      <span>
                        {error}
                      </span>
                    </div>
                  )}

                  {/* Submit */}

                  <button
                    type="submit"
                    className="login-submit-button"
                    disabled={loading}
                  >

                    {loading ? (
                      <>
                        <span className="login-spinner" />
                        <span>
                          Signing in...
                        </span>
                      </>
                    ) : (
                      <>
                        <span>Sign In</span>

                        <span className="login-submit-arrow">
                          →
                        </span>
                      </>
                    )}

                  </button>

                </form>
              </>

            ) : (

              /* ================= FORGOT PASSWORD ================= */

              <ForgotPassword
                onBack={handleBackToLogin}
              />

            )}

            {!forgotMode && (
              <div className="login-footer">
                <span>P1NOVA</span>

                <span className="login-footer-dot">
                  •
                </span>

                <span>
                  Enterprise Resource Planning
                </span>
              </div>
            )}

          </div>

        </section>

      </section>

    </main>
  );
}

export default Login;