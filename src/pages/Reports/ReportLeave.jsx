import React from "react";

import "./ReportLeave.css";


function ReportLeave({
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
     FORMAT ENUM
  ========================================================= */

  const formatEnum = (value) => {

    if (!value) {
      return "-";
    }

    return String(value)
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );

  };


  /* =========================================================
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (status) => {

    if (!status) {
      return "leave-status-default";
    }

    return (
      `leave-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     LEAVE TYPE CLASS
  ========================================================= */

  const getLeaveTypeClass = (leaveType) => {

    if (!leaveType) {
      return "leave-type-default";
    }

    return (
      `leave-type-${String(
        leaveType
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

      <section className="report-leave">

        <div className="report-leave-header">

          <div>

            <span className="report-leave-label">
              LEAVE REPORT
            </span>

            <h3>
              Leave Details
            </h3>

          </div>

        </div>


        <div className="report-leave-empty">

          <div className="report-leave-empty-icon">
            📅
          </div>

          <h4>
            No leave records
          </h4>

          <p>
            There are no leave records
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

    <section className="report-leave">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="report-leave-header">

        <div>

          <span className="report-leave-label">
            LEAVE REPORT
          </span>

          <h3>
            Leave Details
          </h3>

          <p>
            Complete leave applications,
            dates and approval status.
          </p>

        </div>


        <div className="report-leave-count">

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

      <div className="report-leave-table-wrapper">

        <table className="report-leave-table">

          <thead>

            <tr>

              <th>
                Employee
              </th>

              <th>
                Leave Type
              </th>

              <th>
                Start Date
              </th>

              <th>
                End Date
              </th>

              <th>
                Reason
              </th>

              <th>
                Status
              </th>

              <th>
                Applied At
              </th>

            </tr>

          </thead>


          <tbody>

            {data.map(
              (leave) => (

                <tr
                  key={
                    leave.id
                  }
                >

                  {/* =========================================
                      EMPLOYEE
                  ========================================= */}

                  <td>

                    <div className="leave-employee">

                      <strong>
                        {
                          leave.employeeName ||
                          "Unknown Employee"
                        }
                      </strong>

                      {leave.employeeId && (

                        <small>
                          ID: {
                            leave.employeeId
                          }
                        </small>

                      )}

                    </div>

                  </td>


                  {/* =========================================
                      LEAVE TYPE
                  ========================================= */}

                  <td>

                    <span
                      className={`leave-type ${getLeaveTypeClass(
                        leave.leaveType
                      )}`}
                    >

                      {
                        formatEnum(
                          leave.leaveType
                        )
                      }

                    </span>

                  </td>


                  {/* =========================================
                      START DATE
                  ========================================= */}

                  <td>

                    <span className="leave-date">

                      {
                        formatDate(
                          leave.startDate
                        )
                      }

                    </span>

                  </td>


                  {/* =========================================
                      END DATE
                  ========================================= */}

                  <td>

                    <span className="leave-date">

                      {
                        formatDate(
                          leave.endDate
                        )
                      }

                    </span>

                  </td>


                  {/* =========================================
                      REASON
                  ========================================= */}

                  <td>

                    <span
                      className="leave-reason"
                      title={
                        leave.reason ||
                        "-"
                      }
                    >

                      {
                        leave.reason ||
                        "-"
                      }

                    </span>

                  </td>


                  {/* =========================================
                      STATUS
                  ========================================= */}

                  <td>

                    <span
                      className={`leave-status ${getStatusClass(
                        leave.status
                      )}`}
                    >

                      {
                        formatEnum(
                          leave.status
                        )
                      }

                    </span>

                  </td>


                  {/* =========================================
                      APPLIED AT
                  ========================================= */}

                  <td>

                    <span className="leave-applied-at">

                      {
                        formatDateTime(
                          leave.appliedAt
                        )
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

      <div className="report-leave-footer">

        Showing{" "}

        <strong>
          {data.length}
        </strong>{" "}

        leave record
        {data.length !== 1
          ? "s"
          : ""}

      </div>


    </section>

  );

}


export default ReportLeave;