import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import "./Team.css";

import {
  getAllTeams,
  getMyTeam,
} from "../../services/teamService";

import TeamActions from "./TeamActions";
import TeamSummary from "./TeamSummary";
import TeamTable from "./TeamTable";
import TeamMembers from "./TeamMembers";


// =========================================================
// TEAM PAGE
// =========================================================
// Main Team Management page.
//
// Access:
// CEO       → All teams
// MANAGER   → All teams
// HR        → All teams
// TEAM_LEAD → Own team only
//
// Employees do not have access to this module.
// =========================================================

function Team() {

  // =========================================================
  // TEAM DATA
  // =========================================================

  const [teams, setTeams] = useState([]);

  const [selectedTeam, setSelectedTeam] =
    useState(null);


  // =========================================================
  // LOADING STATES
  // =========================================================

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);


  // =========================================================
  // MESSAGE STATES
  // =========================================================

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");


  // =========================================================
  // GET CURRENT USER ROLE
  // =========================================================
  // Role is normally stored during login.
  //
  // Supported values:
  // TEAM_LEAD
  // ROLE_TEAM_LEAD
  // CEO
  // MANAGER
  // HR
  //
  // ROLE_ prefix is removed automatically.
  // =========================================================

  const getCurrentRole = useCallback(() => {

    const storedRole =
      localStorage.getItem("role");

    if (storedRole) {

      return storedRole
        .toUpperCase()
        .replace("ROLE_", "")
        .trim();

    }


    // =======================================================
    // FALLBACK
    // =======================================================
    // If role is not directly stored, try reading it from
    // the JWT access token.
    // =======================================================

    const token =
      localStorage.getItem("accessToken");

    if (!token) {
      return "";
    }

    try {

      const payload =
        JSON.parse(
          atob(
            token
              .split(".")[1]
              .replace(/-/g, "+")
              .replace(/_/g, "/")
          )
        );


      const tokenRole =
        payload.role ||
        payload.roles ||
        payload.authority;


      if (Array.isArray(tokenRole)) {

        return String(tokenRole[0])
          .toUpperCase()
          .replace("ROLE_", "")
          .trim();

      }


      return String(tokenRole || "")
        .toUpperCase()
        .replace("ROLE_", "")
        .trim();

    } catch (err) {

      console.error(
        "Unable to read user role:",
        err
      );

      return "";

    }

  }, []);


  // =========================================================
  // CHECK MANAGEMENT ROLE
  // =========================================================
  // Only these roles can view all teams and create teams.
  // =========================================================

  const isManagementRole = useCallback(() => {

    const role = getCurrentRole();

    return (
      role === "CEO" ||
      role === "MANAGER" ||
      role === "HR"
    );

  }, [getCurrentRole]);


  // =========================================================
  // CHECK TEAM LEAD ROLE
  // =========================================================

  const isTeamLead = useCallback(() => {

    return getCurrentRole() === "TEAM_LEAD";

  }, [getCurrentRole]);


  // =========================================================
  // LOAD TEAMS
  // =========================================================
  // Management:
  //     GET /api/teams
  //
  // Team Lead:
  //     GET /api/teams/my-team
  //
  // IMPORTANT:
  // Team Lead must NEVER call GET /api/teams.
  // That endpoint is protected for CEO / MANAGER / HR.
  // =========================================================

  const loadTeams = useCallback(
    async (preserveSelection = true) => {

      try {

        setLoading(true);

        setError("");


        const role =
          getCurrentRole();


        let data = [];


        // =====================================================
        // TEAM LEAD
        // =====================================================

        if (role === "TEAM_LEAD") {

          const myTeam =
            await getMyTeam();


          data =
            myTeam
              ? [myTeam]
              : [];

        }


        // =====================================================
        // CEO / MANAGER / HR
        // =====================================================

        else if (
          role === "CEO" ||
          role === "MANAGER" ||
          role === "HR"
        ) {

          const allTeams =
            await getAllTeams();

          data =
            Array.isArray(allTeams)
              ? allTeams
              : [];

        }


        // =====================================================
        // UNAUTHORIZED / UNKNOWN ROLE
        // =====================================================
        // Do not call /api/teams for employees or unknown roles.
        // This avoids unnecessary 403 errors.
        // =====================================================

        else {

          setTeams([]);

          setSelectedTeam(null);

          setError(
            "You do not have permission to access Team Management."
          );

          return;

        }

        setTeams(data);


        // =====================================================
        // SELECTED TEAM HANDLING
        // =====================================================
        // IMPORTANT:
        // On first page load, NO team is selected automatically.
        //
        // Therefore the members table stays closed until
        // the user explicitly clicks Select.
        // =====================================================

        setSelectedTeam(
          (currentSelectedTeam) => {

            // No teams available
            if (data.length === 0) {
              return null;
            }


            // =================================================
            // FIRST LOAD
            // =================================================
            // preserveSelection = false means:
            // keep the members section closed.
            // =================================================

            if (!preserveSelection) {
              return null;
            }


            // =================================================
            // GET CURRENT SELECTED TEAM ID
            // =================================================

            const currentSelectedId =
              currentSelectedTeam?.id ??
              currentSelectedTeam?.teamId;


            if (!currentSelectedId) {
              return null;
            }


            // =================================================
            // FIND UPDATED TEAM
            // =================================================

            const updatedSelectedTeam =
              data.find(
                (team) => {

                  const teamId =
                    team?.id ??
                    team?.teamId;

                  return (
                    String(teamId) ===
                    String(currentSelectedId)
                  );

                }
              );


            return (
              updatedSelectedTeam ||
              null
            );

          }
        );

      } catch (err) {

        console.error(
          "Load teams error:",
          err
        );

        setTeams([]);

        setSelectedTeam(null);

        setError(
          err?.message ||
          "Unable to load teams."
        );

      } finally {

        setLoading(false);

      }

    },
    [getCurrentRole]
  );


  // =========================================================
  // INITIAL PAGE LOAD
  // =========================================================
  // false is intentional.
  //
  // It prevents the first team from being automatically
  // selected and opening the members table.
  // =========================================================

  useEffect(() => {

    loadTeams(false);

  }, [loadTeams]);


  // =========================================================
  // SELECT / CLOSE TEAM
  // =========================================================
  // First click:
  //     Open selected team's members.
  //
  // Clicking the same team again:
  //     Close members section.
  //
  // Clicking another team:
  //     Close old team and open new team.
  // =========================================================

  const handleSelectTeam = useCallback(
    (team) => {

      if (!team) {
        return;
      }


      const selectedId =
        selectedTeam?.id ??
        selectedTeam?.teamId;


      const clickedId =
        team?.id ??
        team?.teamId;


      // =====================================================
      // SAME TEAM → CLOSE
      // =====================================================

      if (
        selectedId != null &&
        clickedId != null &&
        String(selectedId) ===
        String(clickedId)
      ) {

        setSelectedTeam(null);

      }


      // =====================================================
      // DIFFERENT TEAM → OPEN
      // =====================================================

      else {

        setSelectedTeam(team);

      }


      // Clear old messages after selecting a team
      setError("");

      setSuccess("");

    },
    [selectedTeam]
  );


  // =========================================================
  // CLOSE TEAM MEMBERS
  // =========================================================

  const handleCloseTeam = useCallback(() => {

    setSelectedTeam(null);

    setError("");

    setSuccess("");

  }, []);


  // =========================================================
  // TEAM UPDATED
  // =========================================================
  // Used after:
  //
  // - Create Team
  // - Add Member
  // - Remove Member
  //
  // Refreshes team data without opening a team automatically.
  // If a team was already selected, that selection is kept.
  // =========================================================

  const handleTeamUpdated = useCallback(
    async (message = "") => {

      try {

        setActionLoading(true);

        setError("");

        setSuccess("");


        // =====================================================
        // Refresh API data
        // =====================================================

        await loadTeams(true);


        // =====================================================
        // Show success message
        // =====================================================

        if (message) {

          setSuccess(message);

        }

      } catch (err) {

        console.error(
          "Team update error:",
          err
        );

        setError(
          err?.message ||
          "Unable to refresh team information."
        );

      } finally {

        setActionLoading(false);

      }

    },
    [loadTeams]
  );


  // =========================================================
  // CLEAR MESSAGES
  // =========================================================

  const clearMessages = useCallback(() => {

    setError("");

    setSuccess("");

  }, []);


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="team-page">


      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <header className="team-page-header">

        <div className="team-page-header-content">

          <div className="team-page-header-icon">
            <span>👥</span>
          </div>

          <div>

            <h1>
              Team Management
            </h1>

            <p>
              Manage teams, Team Leads and
              team members from one place.
            </p>

          </div>

        </div>

      </header>


      {/* =====================================================
          ERROR MESSAGE
      ===================================================== */}

      {error && (

        <div
          className="team-alert team-alert-error"
          role="alert"
        >

          <span className="team-alert-icon">
            !
          </span>

          <span className="team-alert-message">
            {error}
          </span>

          <button
            type="button"
            className="team-alert-close"
            onClick={clearMessages}
            aria-label="Close error message"
          >
            ×
          </button>

        </div>

      )}


      {/* =====================================================
          SUCCESS MESSAGE
      ===================================================== */}

      {success && (

        <div
          className="team-alert team-alert-success"
          role="status"
        >

          <span className="team-alert-icon">
            ✓
          </span>

          <span className="team-alert-message">
            {success}
          </span>

          <button
            type="button"
            className="team-alert-close"
            onClick={clearMessages}
            aria-label="Close success message"
          >
            ×
          </button>

        </div>

      )}


      {/* =====================================================
          TEAM SUMMARY
      ===================================================== */}
      {/* Shows:
          - Total Teams
          - Team Leads
          - Team Members
      */}

      <TeamSummary
        teams={teams}
      />


      {/* =====================================================
          TEAM ACTIONS
      ===================================================== */}
      {/* Create Team is a management-only operation.
      
          CEO / MANAGER / HR:
              Show TeamActions
      
          TEAM_LEAD:
              Hide TeamActions
              
          Team Lead should not see Create Team.
      */}

      {isManagementRole() && (

        <TeamActions
          teams={teams}
          selectedTeam={selectedTeam}
          actionLoading={actionLoading}
          onTeamUpdated={handleTeamUpdated}
        />

      )}


      {/* =====================================================
          TEAM LIST
      ===================================================== */}

      <TeamTable
        teams={teams}
        selectedTeam={selectedTeam}
        loading={loading}
        onSelectTeam={handleSelectTeam}
      />


      {/* =====================================================
          SELECTED TEAM MEMBERS
      ===================================================== */}
      {/* This section is intentionally rendered only when
          selectedTeam exists.
      
          Therefore:
      
          Page load:
              Members table CLOSED
      
          Click Select:
              Members table OPENS
      
          Click same selected team:
              Members table CLOSES
      
          Click another team:
              Previous closes
              New one opens
      */}

      {selectedTeam && (

        <TeamMembers
          team={selectedTeam}
          actionLoading={actionLoading}
          onTeamUpdated={handleTeamUpdated}
          onClose={handleCloseTeam}
        />

      )}

    </div>

  );

}


export default Team;