import React from "react";

import "./DashboardHeader.css";


/* =========================================================
   DASHBOARD HEADER
========================================================= */

function DashboardHeader() {

  return (

    <div className="dashboard-header">

      <div className="dashboard-header-text">

        <span className="dashboard-header-eyebrow">
          ORGANIZATION OVERVIEW
        </span>

        <h1>
          Dashboard
        </h1>

        <p>
          Welcome back, Admin.
          Here's what's happening today.
        </p>

      </div>

    </div>

  );

}


export default DashboardHeader;