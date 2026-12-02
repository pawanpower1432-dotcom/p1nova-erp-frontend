import React from "react";

import "./AttendanceTable.css";

function AttendanceTable({
  attendance,
  loading,
  search,
  statusFilter,
  onSearchChange,
  onStatusChange,
  getEmployeeName,
  formatDate,
  formatDateTime,
  formatWorkingHours,
  onCheckOut,
  actionLoading,
}) {

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {

    return (

      <div className="attendance-card">

        <div className="loading-state">
          Loading attendance...
        </div>

      </div>

    );

  }


  // =========================================================
  // FILTER
  // =========================================================
  const searchValue =
    search
      .toLowerCase()
      .trim();

  const filteredAttendance =
    attendance.filter((record) => {

      const employeeName =
        getEmployeeName(record.employeeId) || "";

      const matchesSearch =
        String(record.id)
          .toLowerCase()
          .includes(searchValue) ||

        String(record.employeeId)
          .toLowerCase()
          .includes(searchValue) ||

        employeeName
          .toLowerCase()
          .includes(searchValue) ||

        String(record.attendanceDate || "")
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        record.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="attendance-card">

      {/* =====================================================
          CARD HEADER
          ===================================================== */}

      <div className="card-header">

        <div>

          <h2>
            Attendance Records
          </h2>

          <p>
            Employee attendance and
            working hour history.
          </p>

        </div>


        {/* ===================================================
            FILTERS
            =================================================== */}

        <div className="attendance-filters">

          <input
            type="text"
            placeholder="Search attendance..."
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value
              )
            }
          />


          <select
            value={statusFilter}
            onChange={(event) =>
              onStatusChange(
                event.target.value
              )
            }
          >

            <option value="All">
              All Status
            </option>

            <option value="PRESENT">
              Present
            </option>

            <option value="HALF_DAY">
              Half Day
            </option>

            <option value="ABSENT">
              Absent
            </option>

            <option value="WEEK_OFF">
              Week Off
            </option>

          </select>

        </div>

      </div>


      {/* =====================================================
          TABLE
          ===================================================== */}

      <div className="table-wrapper">

        <table className="attendance-table">

          <thead>

            <tr>

              <th>ID</th>
              <th>EMPLOYEE</th>
              <th>DATE</th>
              <th>CHECK IN</th>
              <th>CHECK OUT</th>
              <th>WORKING HOURS</th>
              <th>STATUS</th>
              <th>ACTION</th>

            </tr>

          </thead>


          <tbody>

            {filteredAttendance.map(
              (record) => {

                const employeeName =
                  getEmployeeName(
                    record.employeeId
                  );


                const canCheckOut =
                  record.status !==
                  "WEEK_OFF" &&
                  record.checkIn &&
                  !record.checkOut;


                return (

                  <tr key={record.id}>

                    {/* =======================================
                        ID
                        ======================================= */}

                    <td>

                      <strong className="attendance-id">
                        {record.id}
                      </strong>

                    </td>


                    {/* =======================================
                        EMPLOYEE
                        ======================================= */}

                    <td>

                      <div className="employee-cell">

                        <div className="employee-avatar">

                          {employeeName
                            ?.charAt(0)
                            .toUpperCase()}

                        </div>


                        <div>

                          <strong>
                            {employeeName}
                          </strong>

                          <small>
                            EMP-{record.employeeId}
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* =======================================
                        DATE
                        ======================================= */}

                    <td>

                      {formatDate(
                        record.attendanceDate
                      )}

                    </td>


                    {/* =======================================
                        CHECK IN
                        ======================================= */}

                    <td>

                      {formatDateTime(
                        record.checkIn
                      )}

                    </td>


                    {/* =======================================
                        CHECK OUT
                        ======================================= */}

                    <td>

                      {formatDateTime(
                        record.checkOut
                      )}

                    </td>


                    {/* =======================================
                        WORKING HOURS
                        ======================================= */}

                    <td>

                      <strong className="working-hours">
                        {formatWorkingHours(
                          record.workingHours
                        )}
                      </strong>

                    </td>


                    {/* =======================================
                        STATUS
                        ======================================= */}

                    <td>

                      <span
                        className={`status-badge ${String(
                          record.status
                        ).toLowerCase()}`}
                      >

                        <span className="status-dot"></span>

                        {record.status}

                      </span>

                    </td>


                    {/* =======================================
                        ACTION
                        ======================================= */}

                    <td>

                      {canCheckOut && (

                        <button
                          type="button"
                          className="attendance-action-button checkout"
                          disabled={
                            actionLoading
                          }
                          onClick={() =>
                            onCheckOut(
                              record.employeeId
                            )
                          }
                        >
                          Check Out
                        </button>

                      )}


                      {record.checkOut && (

                        <span className="completed-label">
                          Completed
                        </span>

                      )}


                      {record.status ===
                        "WEEK_OFF" && (

                          <span className="completed-label">
                            Week Off
                          </span>

                        )}

                    </td>

                  </tr>

                );

              }
            )}


            {/* =================================================
                EMPTY STATE
                ================================================= */}

            {filteredAttendance.length ===
              0 && (

                <tr>

                  <td
                    colSpan="8"
                    className="empty-state"
                  >
                    No attendance records found.
                  </td>

                </tr>

              )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AttendanceTable;