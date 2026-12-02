import React from "react";

import "./TeamSummary.css";


function TeamSummary({
  teams = [],
}) {

  // =========================================================
  // SAFE TEAM DATA
  // =========================================================
  // Ensures the component always works with an array,
  // even if the API returns unexpected data.
  // =========================================================

  const safeTeams =
    Array.isArray(teams)
      ? teams
      : [];


  // =========================================================
  // TOTAL TEAMS
  // =========================================================

  const totalTeams =
    safeTeams.length;


  // =========================================================
  // TOTAL TEAM MEMBERS
  // =========================================================
  // Counts members across all available teams.
  // =========================================================

  const totalMembers =
    safeTeams.reduce(
      (total, team) => {

        const members =
          Array.isArray(team?.members)
            ? team.members
            : [];

        return total + members.length;

      },
      0
    );


  // =========================================================
  // TOTAL TEAM LEADS
  // =========================================================
  // Counts teams that currently have a Team Lead assigned.
  // =========================================================

  const totalTeamLeads =
    safeTeams.filter(
      (team) =>
        team?.teamLeadId !== null &&
        team?.teamLeadId !== undefined
    ).length;


  // =========================================================
  // SUMMARY CARD DATA
  // =========================================================
  // Keeps the JSX clean and makes adding another summary
  // card easier in the future.
  // =========================================================

  const summaryCards = [

    {
      id: "teams",
      label: "Total Teams",
      value: totalTeams,
      icon: "▦",
    },

    {
      id: "leads",
      label: "Team Leads",
      value: totalTeamLeads,
      icon: "♙",
    },

    {
      id: "members",
      label: "Team Members",
      value: totalMembers,
      icon: "◉",
    },

  ];


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <section
      className="team-summary-grid"
      aria-label="Team summary"
    >

      {summaryCards.map(
        (card) => (

          <article
            className="team-summary-card"
            key={card.id}
          >

            {/* ===============================================
                ICON
            =============================================== */}

            <div
              className="team-summary-icon"
              aria-hidden="true"
            >
              {card.icon}
            </div>


            {/* ===============================================
                SUMMARY CONTENT
            =============================================== */}

            <div className="team-summary-content">

              <span>
                {card.label}
              </span>

              <strong>
                {card.value}
              </strong>

            </div>

          </article>

        )
      )}

    </section>

  );

}


export default TeamSummary;