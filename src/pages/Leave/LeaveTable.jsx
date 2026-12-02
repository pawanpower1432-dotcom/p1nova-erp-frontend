import React, {
  useMemo,
} from "react";

import "./LeaveTable.css";


// =========================================================
// P1NOVA ERP
// LEAVE TABLE
// PROFESSIONAL TABLE COMPONENT
// =========================================================

function LeaveTable({
  leaves = [],
  loading = false,

  search = "",
  statusFilter = "ALL",
  leaveTypeFilter = "ALL",

  onSearchChange,
  onStatusChange,
  onLeaveTypeChange,

  onApprove,
  onReject,

  actionLoading = false,
}) {


  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (date) => {

    if (!date) {
      return "—";
    }

    const [
      year,
      month,
      day,
    ] = date
      .split("-")
      .map(Number);

    const localDate = new Date(
      year,
      month - 1,
      day
    );

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    ).format(localDate);
  };


  // =========================================================
  // FORMAT DATE TIME
  // =========================================================

  const formatDateTime = (value) => {

    if (!value) {
      return "—";
    }

    const date = new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "—";
    }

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
    ).format(date);
  };


  // =========================================================
  // FORMAT LEAVE TYPE
  // =========================================================

  const formatLeaveType = (type) => {

    const labels = {
      CASUAL: "Casual",
      SICK: "Sick",
      EARNED: "Earned",
      UNPAID: "Unpaid",
    };

    return (
      labels[type] ||
      type ||
      "—"
    );
  };


  // =========================================================
  // FILTER LEAVES
  // =========================================================

  const filteredLeaves = useMemo(() => {

    const searchValue =
      search
        .trim()
        .toLowerCase();

    return leaves.filter(
      (leave) => {

        const matchesSearch =
          !searchValue ||
          String(leave.id)
            .toLowerCase()
            .includes(searchValue) ||
          String(leave.employeeId)
            .toLowerCase()
            .includes(searchValue) ||
          String(leave.employeeName)
            .toLowerCase()
            .includes(searchValue) ||
          String(leave.reason)
            .toLowerCase()
            .includes(searchValue);


        const matchesStatus =
          statusFilter === "ALL" ||
          leave.status === statusFilter;


        const matchesLeaveType =
          leaveTypeFilter === "ALL" ||
          leave.leaveType === leaveTypeFilter;


        return (
          matchesSearch &&
          matchesStatus &&
          matchesLeaveType
        );
      }
    );

  }, [
    leaves,
    search,
    statusFilter,
    leaveTypeFilter,
  ]);


  // =========================================================
  // STATUS
  // =========================================================

  const renderStatus = (status) => {

    const label = {
      PENDING: "Pending",
      APPROVED: "Approved",
      REJECTED: "Rejected",
    }[status] ||
      status ||
      "Unknown";


    return (
      <span
        className={`leave-status ${
          String(
            status || ""
          ).toLowerCase()
        }`}
      >

        <span className="leave-status-dot">
        </span>

        {label}

      </span>
    );
  };


  // =========================================================
  // APPROVE
  // =========================================================

  const handleApprove = (leave) => {

    const confirmed =
      window.confirm(
        `Approve leave request for ${
          leave.employeeName ||
          "this employee"
        }?`
      );

    if (!confirmed) {
      return;
    }

    onApprove(leave.id);
  };


  // =========================================================
  // REJECT
  // =========================================================

  const handleReject = (leave) => {

    const confirmed =
      window.confirm(
        `Reject leave request for ${
          leave.employeeName ||
          "this employee"
        }?`
      );

    if (!confirmed) {
      return;
    }

    onReject(leave.id);
  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="leave-table-card">


      {/* =====================================================
          HEADER
          ===================================================== */}

      <div className="leave-table-header">

        <div className="leave-table-heading">

          <h2>
            Leave Requests
          </h2>

          <p>
            Review and manage employee leave
            applications.
          </p>

        </div>


        {!loading && (

          <span className="leave-record-count">

            {filteredLeaves.length}{" "}

            {filteredLeaves.length === 1
              ? "Request"
              : "Requests"}

          </span>

        )}

      </div>


      {/* =====================================================
          FILTERS
          ===================================================== */}

      <div className="leave-table-filters">


        <div className="leave-search-field">

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value
              )
            }
            placeholder="Search employee, ID or reason..."
            disabled={loading}
          />

        </div>


        <select
          value={statusFilter}
          onChange={(event) =>
            onStatusChange(
              event.target.value
            )
          }
          disabled={loading}
        >

          <option value="ALL">
            All Status
          </option>

          <option value="PENDING">
            Pending
          </option>

          <option value="APPROVED">
            Approved
          </option>

          <option value="REJECTED">
            Rejected
          </option>

        </select>


        <select
          value={leaveTypeFilter}
          onChange={(event) =>
            onLeaveTypeChange(
              event.target.value
            )
          }
          disabled={loading}
        >

          <option value="ALL">
            All Types
          </option>

          <option value="CASUAL">
            Casual
          </option>

          <option value="SICK">
            Sick
          </option>

          <option value="EARNED">
            Earned
          </option>

          <option value="UNPAID">
            Unpaid
          </option>

        </select>

      </div>


      {/* =====================================================
          LOADING
          ===================================================== */}

      {loading ? (

        <div className="leave-loading">

          <div className="leave-spinner">
          </div>

          <p>
            Loading leave records...
          </p>

        </div>


      ) : filteredLeaves.length === 0 ? (

        <div className="leave-empty">

          <div className="leave-empty-icon">
            📋
          </div>

          <h3>
            No Leave Records
          </h3>

          <p>
            No leave requests match the
            selected filters.
          </p>

        </div>


      ) : (

        /* ===================================================
           TABLE SCROLL AREA
           =================================================== */

        <div className="leave-table-scroll">

          <table className="leave-data-table">


            {/* =================================================
                EXACT COLUMN CONTROL
                ================================================= */}

            <colgroup>

              <col className="col-id" />

              <col className="col-employee" />

              <col className="col-type" />

              <col className="col-start-date" />

              <col className="col-end-date" />

              <col className="col-reason" />

              <col className="col-status" />

              <col className="col-applied" />

              <col className="col-actions" />

            </colgroup>


            {/* =================================================
                HEADER
                ================================================= */}

            <thead>

              <tr>

                <th>ID</th>

                <th>EMPLOYEE</th>

                <th>LEAVE TYPE</th>

                <th>START DATE</th>

                <th>END DATE</th>

                <th>REASON</th>

                <th>STATUS</th>

                <th>APPLIED AT</th>

                <th>ACTIONS</th>

              </tr>

            </thead>


            {/* =================================================
                BODY
                ================================================= */}

            <tbody>

              {filteredLeaves.map(
                (leave) => (

                  <tr
                    key={leave.id}
                  >


                    {/* ID */}

                    <td>

                      <span className="leave-id-badge">

                        {leave.id}

                      </span>

                    </td>


                    {/* EMPLOYEE */}

                    <td>

                      <div className="leave-employee">

                        <span className="leave-avatar">

                          {leave.employeeName
                            ?.charAt(0)
                            ?.toUpperCase() ||
                            "?"}

                        </span>


                        <div className="leave-employee-info">

                          <strong>

                            {leave.employeeName ||
                              "Unknown Employee"}

                          </strong>

                          <small>
                            ID: {leave.employeeId}
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* LEAVE TYPE */}

                    <td>

                      <span
                        className={`leave-type ${
                          String(
                            leave.leaveType ||
                              ""
                          ).toLowerCase()
                        }`}
                      >

                        {formatLeaveType(
                          leave.leaveType
                        )}

                      </span>

                    </td>


                    {/* START DATE */}

                    <td>

                      <span className="leave-date">
                        {formatDate(
                          leave.startDate
                        )}
                      </span>

                    </td>


                    {/* END DATE */}

                    <td>

                      <span className="leave-date">
                        {formatDate(
                          leave.endDate
                        )}
                      </span>

                    </td>


                    {/* REASON */}

                    <td>

                      <span
                        className="leave-reason"
                        title={
                          leave.reason ||
                          ""
                        }
                      >

                        {leave.reason ||
                          "—"}

                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      {renderStatus(
                        leave.status
                      )}

                    </td>


                    {/* APPLIED AT */}

                    <td>

                      <span
                        className="leave-applied-at"
                        title={
                          formatDateTime(
                            leave.appliedAt
                          )
                        }
                      >

                        {formatDateTime(
                          leave.appliedAt
                        )}

                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      {leave.status ===
                      "PENDING" ? (

                        <div className="leave-action-buttons">

                          <button
                            type="button"
                            className="leave-approve"
                            onClick={() =>
                              handleApprove(
                                leave
                              )
                            }
                            disabled={
                              actionLoading
                            }
                          >
                            Approve
                          </button>


                          <button
                            type="button"
                            className="leave-reject"
                            onClick={() =>
                              handleReject(
                                leave
                              )
                            }
                            disabled={
                              actionLoading
                            }
                          >
                            Reject
                          </button>

                        </div>

                      ) : (

                        <span className="leave-completed">

                          {leave.status ===
                          "APPROVED"
                            ? "Approved"
                            : "Rejected"}

                        </span>

                      )}

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}


export default LeaveTable;