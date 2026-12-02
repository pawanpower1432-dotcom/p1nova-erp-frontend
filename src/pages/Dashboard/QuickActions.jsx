import React from "react";

import "./QuickActions.css";


/* =========================================================
   QUICK ACTIONS
========================================================= */

function QuickActions({
  onNavigate,
}) {

  const handleNavigate = (module) => {

    if (typeof onNavigate === "function") {
      onNavigate(module);
    }

  };


  return (

    <section className="quick-actions-panel dashboard-panel">


      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="quick-actions-header">

        <span className="quick-actions-label">
          SHORTCUTS
        </span>

        <h2>
          Quick Actions
        </h2>

        <p>
          Quickly access frequently used modules.
        </p>

      </div>


      {/* ===================================================
          ACTIONS
      =================================================== */}

      <div className="quick-actions-list">


        {/* =================================================
            EMPLOYEE
        ================================================= */}

        <button
          type="button"
          className="quick-action-item quick-action-employee"
          onClick={() =>
            handleNavigate("employee")
          }
        >

          <span className="quick-action-icon">
            ♙
          </span>

          <span className="quick-action-content">

            <strong>
              Add Employee
            </strong>

            <small>
              Manage employee records
            </small>

          </span>

          <span className="quick-action-arrow">
            →
          </span>

        </button>


        {/* =================================================
            ATTENDANCE
        ================================================= */}

        <button
          type="button"
          className="quick-action-item quick-action-attendance"
          onClick={() =>
            handleNavigate("attendance")
          }
        >

          <span className="quick-action-icon">
            ✓
          </span>

          <span className="quick-action-content">

            <strong>
              Attendance
            </strong>

            <small>
              View attendance records
            </small>

          </span>

          <span className="quick-action-arrow">
            →
          </span>

        </button>


        {/* =================================================
            LEAVE
        ================================================= */}

        <button
          type="button"
          className="quick-action-item quick-action-leave"
          onClick={() =>
            handleNavigate("leave")
          }
        >

          <span className="quick-action-icon">
            ◫
          </span>

          <span className="quick-action-content">

            <strong>
              Leave Request
            </strong>

            <small>
              Manage employee leaves
            </small>

          </span>

          <span className="quick-action-arrow">
            →
          </span>

        </button>


        {/* =================================================
            PAYROLL
        ================================================= */}

        <button
          type="button"
          className="quick-action-item quick-action-payroll"
          onClick={() =>
            handleNavigate("payroll")
          }
        >

          <span className="quick-action-icon">
            ₹
          </span>

          <span className="quick-action-content">

            <strong>
              Payroll
            </strong>

            <small>
              Manage payroll operations
            </small>

          </span>

          <span className="quick-action-arrow">
            →
          </span>

        </button>


      </div>

    </section>

  );

}


export default QuickActions;