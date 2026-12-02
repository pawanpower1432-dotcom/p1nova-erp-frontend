import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getDashboard,
} from "../../services/dashboardService";

import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";
import AttendanceOverview from "./AttendanceOverview";
import QuickActions from "./QuickActions";
import RecentEmployees from "./RecentEmployees";

import "./Dashboard.css";


/* =========================================================
   DASHBOARD PAGE

   Main container for the Dashboard module.

   Responsibilities:
   - Load Dashboard data
   - Handle loading state
   - Handle API errors
   - Pass data to Dashboard components
   - Handle navigation requested by Dashboard components

   App.jsx remains responsible for:
   - Sidebar
   - Topbar
   - Authentication
   - Module navigation
========================================================= */

function Dashboard({
  onNavigate,
}) {


  /* =========================================================
     STATE
  ========================================================= */

  const [dashboardData, setDashboardData] =
    useState(null);


  const [loading, setLoading] =
    useState(true);


  const [error, setError] =
    useState("");


  /* =========================================================
     LOAD DASHBOARD DATA
  ========================================================= */

  const loadDashboard =
    useCallback(async () => {

      try {

        setLoading(true);
        setError("");


        /* -----------------------------------------------
           Request Dashboard data from backend
        ------------------------------------------------ */

        const data =
          await getDashboard();


        /* -----------------------------------------------
           Store API response
        ------------------------------------------------ */

        setDashboardData(
          data
        );

      } catch (err) {

        console.error(
          "Dashboard load error:",
          err
        );


        setError(
          err?.message ||
          "Unable to load dashboard."
        );

      } finally {

        setLoading(false);

      }

    }, []);


  /* =========================================================
     INITIAL LOAD

     Runs once when Dashboard is mounted.
  ========================================================= */

  useEffect(() => {

    loadDashboard();

  }, [loadDashboard]);


  /* =========================================================
     LOADING STATE
  ========================================================= */

  if (loading) {

    return (

      <main className="dashboard-page">

        <div className="dashboard-loading">

          <div
            className="dashboard-loading-spinner"
          />

          <p>
            Loading dashboard...
          </p>

        </div>

      </main>

    );

  }


  /* =========================================================
     ERROR STATE
  ========================================================= */

  if (error) {

    return (

      <main className="dashboard-page">

        <div className="dashboard-error">


          {/* ERROR ICON */}

          <div className="dashboard-error-icon">
            !
          </div>


          {/* ERROR TITLE */}

          <h2>
            Dashboard unavailable
          </h2>


          {/* ERROR MESSAGE */}

          <p>
            {error}
          </p>


          {/* RETRY */}

          <button
            type="button"
            className="dashboard-retry-button"
            onClick={loadDashboard}
          >
            Try Again
          </button>

        </div>

      </main>

    );

  }


  /* =========================================================
     MAIN DASHBOARD
  ========================================================= */

  return (

    <main className="dashboard-page">

      <div className="dashboard-container">


        {/* =================================================
            DASHBOARD HEADER
        ================================================= */}

        <DashboardHeader />


        {/* =================================================
            DASHBOARD STATISTICS

            Receives complete backend response.
        ================================================= */}

        <DashboardStats
          data={dashboardData}
        />


        {/* =================================================
            ATTENDANCE + QUICK ACTIONS
        ================================================= */}

        <div className="dashboard-grid">


          {/* ATTENDANCE */}

          <AttendanceOverview
            data={dashboardData}
          />


          {/* QUICK ACTIONS */}

          <QuickActions
            onNavigate={onNavigate}
          />

        </div>


        {/* =================================================
            RECENT EMPLOYEES
        ================================================= */}

        <RecentEmployees
          onNavigate={onNavigate}
        />

      </div>

    </main>

  );

}


export default Dashboard;