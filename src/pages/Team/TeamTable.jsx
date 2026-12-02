import React from "react";

import "./TeamTable.css";


function TeamTable({
  teams = [],
  selectedTeam = null,
  loading = false,
  onSelectTeam,
}) {

  // =========================================================
  // SAFE TEAM DATA
  // =========================================================
  // Makes sure the component always works with an array.
  // =========================================================

  const safeTeams =
    Array.isArray(teams)
      ? teams
      : [];


  // =========================================================
  // GET TEAM ID
  // =========================================================
  // Supports both "id" and "teamId" response formats.
  // =========================================================

  const getTeamId = (team) => {

    return (
      team?.id ??
      team?.teamId
    );

  };


  // =========================================================
  // CHECK SELECTED TEAM
  // =========================================================

  const isTeamSelected = (team) => {

    const selectedId =
      getTeamId(selectedTeam);

    const teamId =
      getTeamId(team);

    return (
      selectedId !== null &&
      selectedId !== undefined &&
      teamId !== null &&
      teamId !== undefined &&
      String(selectedId) === String(teamId)
    );

  };


  // =========================================================
  // TEAM SELECT HANDLER
  // =========================================================

  const handleSelect = (team) => {

    if (
      typeof onSelectTeam ===
      "function"
    ) {

      onSelectTeam(team);

    }

  };


  // =========================================================
  // LOADING STATE
  // =========================================================

  if (loading) {

    return (

      <section
        className="team-table-card"
        aria-label="Teams"
      >

        <div className="team-table-header">

          <div className="team-table-title">

            <span className="team-section-eyebrow">
              ORGANIZATION
            </span>

            <h2>
              Teams
            </h2>

            <p>
              View and manage your organization's
              teams.
            </p>

          </div>

        </div>


        <div className="team-table-loading">

          <div className="team-loading-spinner" />

          <span>
            Loading teams...
          </span>

        </div>

      </section>

    );

  }


  // =========================================================
  // EMPTY STATE
  // =========================================================

  if (safeTeams.length === 0) {

    return (

      <section
        className="team-table-card"
        aria-label="Teams"
      >

        <div className="team-table-header">

          <div className="team-table-title">

            <span className="team-section-eyebrow">
              ORGANIZATION
            </span>

            <h2>
              Teams
            </h2>

            <p>
              View and manage your organization's
              teams.
            </p>

          </div>

          <span className="team-count">
            0 teams
          </span>

        </div>


        <div className="team-table-empty">

          <div
            className="team-empty-icon"
            aria-hidden="true"
          >
            ▦
          </div>

          <h3>
            No teams found
          </h3>

          <p>
            There are no teams available
            to display.
          </p>

        </div>

      </section>

    );

  }


  // =========================================================
  // RENDER TABLE
  // =========================================================

  return (

    <section
      className="team-table-card"
      aria-label="Teams"
    >


      {/* =====================================================
          TABLE HEADER
      ===================================================== */}

      <div className="team-table-header">

        <div className="team-table-title">

          <span className="team-section-eyebrow">
            ORGANIZATION
          </span>

          <h2>
            Teams
          </h2>

          <p>
            Select a team to view its members.
          </p>

        </div>


        {/* ===================================================
            TEAM COUNT
        =================================================== */}

        <span className="team-count">

          {safeTeams.length}

          {safeTeams.length === 1
            ? " team"
            : " teams"}

        </span>

      </div>


      {/* =====================================================
          TABLE WRAPPER
      ===================================================== */}
      {/* Horizontal scrolling is enabled on smaller screens
          so columns never become incorrectly compressed. */}
      {/* ===================================================== */}

      <div className="team-table-scroll">

        <table className="team-data-table">

          {/* =================================================
              TABLE HEAD
          ================================================= */}

          <thead>

            <tr>

              <th className="team-col-name">
                Team
              </th>

              <th className="team-col-lead">
                Team Lead
              </th>

              <th className="team-col-members">
                Members
              </th>

              <th className="team-col-status">
                Status
              </th>

              <th className="team-col-action">
                Action
              </th>

            </tr>

          </thead>


          {/* =================================================
              TABLE BODY
          ================================================= */}

          <tbody>

            {safeTeams.map(
              (team) => {

                const teamId =
                  getTeamId(team);

                const members =
                  Array.isArray(team?.members)
                    ? team.members
                    : [];

                const memberCount =
                  members.length;

                const selected =
                  isTeamSelected(team);


                return (

                  <tr
                    key={teamId}
                    className={
                      selected
                        ? "team-table-row selected"
                        : "team-table-row"
                    }
                    onClick={() =>
                      handleSelect(team)
                    }
                  >


                    {/* =======================================
                        TEAM
                    ======================================= */}

                    <td className="team-col-name">

                      <div className="team-name-cell">

                        <div
                          className={
                            selected
                              ? "team-avatar selected"
                              : "team-avatar"
                          }
                        >

                          {team?.teamName
                            ?.charAt(0)
                            .toUpperCase() ||
                            "T"}

                        </div>

                        <div className="team-name-content">

                          <strong>
                            {team?.teamName ||
                              "Unnamed Team"}
                          </strong>

                          <span>
                            Team ID:{" "}
                            {teamId ?? "—"}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* =======================================
                        TEAM LEAD
                    ======================================= */}

                    <td className="team-col-lead">

                      <div className="team-lead-cell">

                        <div className="table-person-avatar">

                          {team?.teamLeadName
                            ?.charAt(0)
                            .toUpperCase() ||
                            "—"}

                        </div>

                        <div className="table-person-info">

                          <strong>
                            {team?.teamLeadName ||
                              "Not assigned"}
                          </strong>

                          <span>
                            Team Lead
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* =======================================
                        MEMBERS
                    ======================================= */}

                    <td className="team-col-members">

                      <span className="member-count-value">

                        {memberCount}

                      </span>

                      <span className="member-count-label">

                        {memberCount === 1
                          ? "member"
                          : "members"}

                      </span>

                    </td>


                    {/* =======================================
                        STATUS
                    ======================================= */}

                    <td className="team-col-status">

                      <span className="team-status-badge">

                        <span className="team-status-dot" />

                        Active

                      </span>

                    </td>


                    {/* =======================================
                        ACTION
                    ======================================= */}

                    <td className="team-col-action">

                      <button
                        type="button"
                        className={
                          selected
                            ? "team-view-button selected"
                            : "team-view-button"
                        }
                        onClick={(event) => {

                          event.stopPropagation();

                          handleSelect(team);

                        }}
                        aria-label={
                          selected
                            ? `Close ${team?.teamName || "team"}`
                            : `View ${team?.teamName || "team"}`
                        }
                      >

                        <span>
                          {selected
                            ? "Close"
                            : "View"}
                        </span>

                        <span
                          className="team-view-arrow"
                          aria-hidden="true"
                        >
                          {selected
                            ? "↑"
                            : "→"}
                        </span>

                      </button>

                    </td>

                  </tr>

                );

              }
            )}

          </tbody>

        </table>

      </div>


      {/* =====================================================
          TABLE FOOTER
      ===================================================== */}

      <div className="team-table-footer">

        <span>
          Showing {safeTeams.length}{" "}
          {safeTeams.length === 1
            ? "team"
            : "teams"}
        </span>

        <span className="team-table-footer-hint">
          Select a row to view members
        </span>

      </div>

    </section>

  );

}


export default TeamTable;