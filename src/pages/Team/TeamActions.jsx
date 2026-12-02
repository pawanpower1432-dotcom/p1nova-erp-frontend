import React, {
  useState,
} from "react";

import TeamForm from "./TeamForm";

import "./TeamActions.css";


// =========================================================
// TEAM ACTIONS
// =========================================================
// Contains management actions for the Team module.
//
// Allowed roles:
// CEO
// MANAGER
// HR
//
// Team Lead / Employee:
// No team creation controls.
//
// Main action:
// Create Team
// =========================================================

function TeamActions({
  actionLoading = false,
  onTeamUpdated,
}) {


  // =========================================================
  // CREATE FORM VISIBILITY
  // =========================================================
  // false → Create Team button is visible
  // true  → Team creation form is visible
  // =========================================================

  const [showForm, setShowForm] =
    useState(false);


  // =========================================================
  // GET CURRENT USER ROLE
  // =========================================================
  // First tries localStorage role.
  //
  // If role is missing, tries to read the role from
  // the JWT access token.
  //
  // Supports:
  // CEO
  // ROLE_CEO
  // MANAGER
  // ROLE_MANAGER
  // HR
  // ROLE_HR
  // =========================================================

  const getCurrentRole = () => {

    // =======================================================
    // TRY LOCAL STORAGE
    // =======================================================

    const storedRole =
      localStorage.getItem("role");


    if (storedRole) {

      return storedRole
        .toUpperCase()
        .replace("ROLE_", "")
        .trim();

    }


    // =======================================================
    // FALLBACK TO ACCESS TOKEN
    // =======================================================

    const token =
      localStorage.getItem("accessToken");


    if (!token) {

      return "";

    }


    try {

      // =====================================================
      // Decode JWT payload
      // =====================================================

      const payload =
        JSON.parse(
          atob(
            token
              .split(".")[1]
              .replace(/-/g, "+")
              .replace(/_/g, "/")
          )
        );


      // =====================================================
      // Possible JWT role properties
      // =====================================================

      const tokenRole =
        payload.role ||
        payload.roles ||
        payload.authority;


      // =====================================================
      // If roles are stored as an array
      // =====================================================

      if (Array.isArray(tokenRole)) {

        return String(
          tokenRole[0] || ""
        )
          .toUpperCase()
          .replace("ROLE_", "")
          .trim();

      }


      // =====================================================
      // Normal role value
      // =====================================================

      return String(
        tokenRole || ""
      )
        .toUpperCase()
        .replace("ROLE_", "")
        .trim();

    } catch (error) {

      console.error(
        "Unable to read user role:",
        error
      );

      return "";

    }

  };


  // =========================================================
  // CURRENT ROLE
  // =========================================================

  const role =
    getCurrentRole();


  // =========================================================
  // TEAM MANAGEMENT ACCESS
  // =========================================================
  // Backend also allows only:
  //
  // CEO
  // MANAGER
  // HR
  //
  // to create teams.
  // =========================================================

  const canManageTeams =
    role === "CEO" ||
    role === "MANAGER" ||
    role === "HR";


  // =========================================================
  // OPEN CREATE TEAM FORM
  // =========================================================

  const handleOpenForm = () => {

    // Do not allow another action while loading

    if (actionLoading) {

      return;

    }


    setShowForm(true);

  };


  // =========================================================
  // CLOSE CREATE TEAM FORM
  // =========================================================

  const handleCloseForm = () => {

    // Prevent closing while API action is running

    if (actionLoading) {

      return;

    }


    setShowForm(false);

  };


  // =========================================================
  // TEAM CREATED SUCCESSFULLY
  // =========================================================
  // TeamForm calls this after successful creation.
  //
  // Parent Team.jsx:
  // 1. Refreshes teams
  // 2. Shows success message
  //
  // Then this form closes automatically.
  // =========================================================

  const handleTeamCreated = async (
    message = "Team created successfully."
  ) => {

    try {

      // =====================================================
      // Ask parent to refresh team data
      // =====================================================

      if (
        typeof onTeamUpdated ===
        "function"
      ) {

        await onTeamUpdated(message);

      }

      // =====================================================
      // Automatically close Create Team form
      // =====================================================

      setShowForm(false);

    } catch (error) {

      console.error(
        "Team creation refresh error:",
        error
      );

    }

  };


  // =========================================================
  // ACCESS CONTROL
  // =========================================================
  // Team Lead and Employee must not see Create Team.
  //
  // Backend security is still the final authority.
  // This is only frontend visibility control.
  // =========================================================

  if (!canManageTeams) {

    return null;

  }


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <section
      className="team-actions"
      aria-label="Team operations"
    >


      {/* =====================================================
          CREATE TEAM BUTTON
      ===================================================== */}

      {!showForm && (

        <div className="team-actions-header">


          {/* =================================================
              ACTION INFORMATION
          ================================================= */}

          <div className="team-actions-info">

            <span className="team-actions-label">
              TEAM OPERATIONS
            </span>

            <h2>
              Team Management
            </h2>

            <p>
              Create and manage
              organizational teams.
            </p>

          </div>


          {/* =================================================
              CREATE TEAM BUTTON
          ================================================= */}

          <button
            type="button"
            className="team-create-button"
            onClick={handleOpenForm}
            disabled={actionLoading}
          >

            <span
              className="team-create-icon"
              aria-hidden="true"
            >
              +
            </span>

            <span>
              Create Team
            </span>

          </button>

        </div>

      )}


      {/* =====================================================
          CREATE TEAM FORM
      ===================================================== */}

      {showForm && (

        <TeamForm
          onClose={handleCloseForm}
          onTeamCreated={handleTeamCreated}
          actionLoading={actionLoading}
        />

      )}

    </section>

  );

}


export default TeamActions;