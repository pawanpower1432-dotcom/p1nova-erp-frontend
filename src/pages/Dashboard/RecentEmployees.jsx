import React, {
  useEffect,
  useState,
} from "react";

import "./RecentEmployees.css";


/* =========================================================
   RECENT EMPLOYEES
========================================================= */

function RecentEmployees({
  onNavigate,
}) {

  const [employees, setEmployees] =
    useState([]);


  /* =========================================================
     LOAD RECENT EMPLOYEES
  ========================================================= */

  useEffect(() => {

    /*
     * Employee API integration will be connected here.
     *
     * For now the component safely renders an empty state.
     * This keeps the Dashboard independent from hardcoded
     * employee records.
     */

    setEmployees([]);

  }, []);


  /* =========================================================
     NAVIGATE TO EMPLOYEE MODULE
  ========================================================= */

  const handleViewAll = () => {

    if (typeof onNavigate === "function") {

      onNavigate("employee");

    }

  };


  /* =========================================================
     MAIN COMPONENT
  ========================================================= */

  return (

    <section className="recent-employees dashboard-panel">


      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="recent-employees-header">

        <div>

          <span className="recent-employees-label">
            EMPLOYEES
          </span>

          <h2>
            Recent Employees
          </h2>

        </div>


        <button
          type="button"
          className="recent-employees-view-button"
          onClick={handleViewAll}
        >
          View All →
        </button>

      </div>


      {/* ===================================================
          EMPLOYEE LIST
      =================================================== */}

      <div className="recent-employees-list">

        {employees.length > 0 ? (

          employees.map(
            (employee) => (

              <div
                className="recent-employee-row"
                key={
                  employee.id ||
                  employee.employeeId
                }
              >

                <div className="recent-employee-user">

                  <div className="recent-employee-avatar">
                    {(
                      employee.name ||
                      employee.employeeName ||
                      "E"
                    ).charAt(0)}
                  </div>


                  <div className="recent-employee-info">

                    <strong>
                      {
                        employee.name ||
                        employee.employeeName ||
                        "Employee"
                      }
                    </strong>

                    <small>
                      {
                        employee.designation ||
                        "Employee"
                      }
                    </small>

                  </div>

                </div>


                <StatusBadge
                  status={
                    employee.status ||
                    "Active"
                  }
                />

              </div>

            )
          )

        ) : (

          <div className="recent-employees-empty">

            <div className="recent-employees-empty-icon">
              ♙
            </div>

            <p>
              No recent employees found.
            </p>

          </div>

        )}

      </div>

    </section>

  );

}


/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  status,
}) {

  const normalizedStatus =
    String(status)
      .toLowerCase()
      .replace(/\s+/g, "-");


  return (

    <span
      className={`recent-employee-status ${
        normalizedStatus
      }`}
    >

      <span />

      {status}

    </span>

  );

}


export default RecentEmployees;