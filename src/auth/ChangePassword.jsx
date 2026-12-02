import React, { useState } from "react";
import "./ChangePassword.css";
import { changeCredentials } from "../services/authService";

/*
=========================================================
CHANGE PASSWORD

Used when:
- User logs in for the first time
- User has reset their password
- User opens Change Password from Profile

Back button:
- Visible only when opened from Profile
- Hidden during mandatory password change
=========================================================
*/

function ChangePassword({
  onPasswordChanged,
  showBackButton = false,
  onBack,
}) {
  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleBack = () => {
    if (loading) {
      return;
    }

    if (onBack) {
      onBack();
    }
  };


  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (loading) {
      return;
    }


    if (!currentPassword) {
      setError(
        "Current password is required."
      );
      return;
    }


    if (!newPassword) {
      setError(
        "New password is required."
      );
      return;
    }


    if (!confirmPassword) {
      setError(
        "Please confirm your new password."
      );
      return;
    }


    if (newPassword !== confirmPassword) {
      setError(
        "New passwords do not match."
      );
      return;
    }


    if (newPassword === currentPassword) {
      setError(
        "New password must be different from current password."
      );
      return;
    }


    try {
      setLoading(true);


      const currentUsername =
        localStorage.getItem("username") || "";


      await changeCredentials(
        currentPassword,
        currentUsername,
        newPassword
      );


      localStorage.setItem(
        "mustChangePassword",
        "false"
      );


      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");


      if (onPasswordChanged) {
        onPasswordChanged();
      }

    } catch (changeError) {

      console.error(
        "Change password error:",
        changeError
      );


      setError(
        changeError?.message ||
        "Unable to change password."
      );

    } finally {

      setLoading(false);

    }
  };


  return (
    <div className="change-password-page">

      {/* PASSWORD CARD */}

      <div className="change-password-card">

        <div className="change-password-header">

          <div className="change-password-icon">
            🔐
          </div>

          <h1>
            Change Password
          </h1>

          <p>
            You must change your password before
            continuing to the ERP.
          </p>

        </div>


        <form
          className="change-password-form"
          onSubmit={handleSubmit}
        >

          {/* CURRENT PASSWORD */}

          <div className="change-password-field">

            <label htmlFor="current-password">
              Current Password
            </label>

            <div className="change-password-input-wrapper">

              <input
                id="current-password"
                type={
                  showCurrentPassword
                    ? "text"
                    : "password"
                }
                value={currentPassword}
                onChange={(event) =>
                  setCurrentPassword(
                    event.target.value
                  )
                }
                autoComplete="current-password"
                disabled={loading}
              />

              <button
                type="button"
                onClick={() =>
                  setShowCurrentPassword(
                    (current) => !current
                  )
                }
                disabled={loading}
              >
                {showCurrentPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* NEW PASSWORD */}

          <div className="change-password-field">

            <label htmlFor="new-password">
              New Password
            </label>

            <div className="change-password-input-wrapper">

              <input
                id="new-password"
                type={
                  showNewPassword
                    ? "text"
                    : "password"
                }
                value={newPassword}
                onChange={(event) =>
                  setNewPassword(
                    event.target.value
                  )
                }
                autoComplete="new-password"
                disabled={loading}
              />

              <button
                type="button"
                onClick={() =>
                  setShowNewPassword(
                    (current) => !current
                  )
                }
                disabled={loading}
              >
                {showNewPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* CONFIRM PASSWORD */}

          <div className="change-password-field">

            <label htmlFor="confirm-password">
              Confirm New Password
            </label>

            <div className="change-password-input-wrapper">

              <input
                id="confirm-password"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(
                    event.target.value
                  )
                }
                autoComplete="new-password"
                disabled={loading}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (current) => !current
                  )
                }
                disabled={loading}
              >
                {showConfirmPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

          </div>


          {/* ERROR */}

          {error && (
            <div
              className="change-password-error"
              role="alert"
            >
              {error}
            </div>
          )}


          {/* SUBMIT */}

          <button
            type="submit"
            className="change-password-submit"
            disabled={loading}
          >
            {loading
              ? "Updating..."
              : "Change Password"}
          </button>

        </form>

      </div>


      {/* BACK TO ERP
          Outside the card
          Only visible from Profile
      */}

      {showBackButton && (
        <button
          type="button"
          className="change-password-back"
          onClick={handleBack}
          disabled={loading}
        >
          <span className="change-password-back-arrow">
            ←
          </span>

          <span>
            Back to ERP
          </span>
        </button>
      )}

    </div>
  );
}

export default ChangePassword;