import React from "react";

import "./ReportAttendance.css";


function ReportAttendance({
  data = [],
}) {


  /* =========================================================
     FORMAT DATE
  ========================================================= */

  const formatDate = (value) => {

    if (!value) {
      return "-";
    }

    try {

      return new Intl.DateTimeFormat(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ).format(
        new Date(value)
      );

    } catch {

      return "-";

    }

  };


  /* =========================================================
     FORMAT DATE TIME
  ========================================================= */

  const formatDateTime = (value) => {

    if (!value) {
      return "-";
    }

    try {

      return new Intl.DateTimeFormat(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }
      ).format(
        new Date(value)
      );

    } catch {

      return "-";

    }

  };


  /* =========================================================
     FORMAT WORKING HOURS
  ========================================================= */

  const formatWorkingHours = (
    value
  ) => {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "-";
    }

    const hours =
      Number(value);

    if (Number.isNaN(hours)) {
      return "-";
    }

    return `${hours.toFixed(2)} hrs`;

  };


  /* =========================================================
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (
    status
  ) => {

    if (!status) {
      return "attendance-status-default";
    }

    return (
      `attendance-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (
    !Array.isArray(data) ||
    data.length === 0
  ) {

    return (

      <section className="report-attendance">

        <div className="report-attendance-header">

          <div>

            <span className="report-attendance-label">
              ATTENDANCE REPORT
            </span>

            <h3>
              Attendance Details
            </h3>

          </div>

        </div>


        <div className="report-attendance-empty">

          <div className="report-attendance-empty-icon">
            ✓
          </div>

          <h4>
            No attendance records
          </h4>

          <p>
            There are no attendance records
            available to display.
          </p>

        </div>

      </section>

    );

  }


  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <section className="report-attendance">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="report-attendance-header">

        <div>

          <span className="report-attendance-label">
            ATTENDANCE REPORT
          </span>

          <h3>
            Attendance Details
          </h3>

          <p>
            Complete attendance records
            with check-in and check-out details.
          </p>

        </div>


        <div className="report-attendance-count">

          <strong>
            {data.length}
          </strong>

          <span>
            Records
          </span>

        </div>

      </div>


      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="report-attendance-table-wrapper">

        <table className="report-attendance-table">

          <thead>

            <tr>

              <th>
                Employee
              </th>

              <th>
                Date
              </th>

              <th>
                Check In
              </th>

              <th>
                Check Out
              </th>

              <th>
                Working Hours
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>


          <tbody>

            {data.map(
              (attendance) => (

                <tr
                  key={
                    attendance.id
                  }
                >

                  <td>

                    <div className="attendance-employee">

                      <strong>
                        {
                          attendance.employeeName ||
                          "Unknown Employee"
                        }
                      </strong>

                      {attendance.employeeId && (

                        <small>
                          ID: {
                            attendance.employeeId
                          }
                        </small>

                      )}

                    </div>

                  </td>


                  <td>

                    <span className="attendance-date">

                      {
                        formatDate(
                          attendance.attendanceDate
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="attendance-time">

                      {
                        formatDateTime(
                          attendance.checkIn
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="attendance-time">

                      {
                        formatDateTime(
                          attendance.checkOut
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="attendance-hours">

                      {
                        formatWorkingHours(
                          attendance.workingHours
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span
                      className={`attendance-status ${getStatusClass(
                        attendance.status
                      )}`}
                    >

                      {
                        attendance.status ||
                        "UNKNOWN"
                      }

                    </span>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="report-attendance-footer">

        Showing{" "}

        <strong>
          {data.length}
        </strong>{" "}

        attendance record
        {data.length !== 1
          ? "s"
          : ""}

      </div>


    </section>

  );

}


export default ReportAttendance;