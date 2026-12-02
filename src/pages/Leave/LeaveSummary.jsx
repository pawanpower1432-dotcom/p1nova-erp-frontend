import React from "react";

import "./LeaveSummary.css";


// =========================================================
// LEAVE SUMMARY
// =========================================================
// Displays high-level leave statistics.
// Business/API calls should NOT be handled here.
// =========================================================


function LeaveSummary({
  leaves = [],
}) {


  // =========================================================
  // SUMMARY COUNTS
  // =========================================================

  const totalLeaves =
    leaves.length;


  const pendingCount =
    leaves.filter(
      (leave) =>
        leave.status === "PENDING"
    ).length;


  const approvedCount =
    leaves.filter(
      (leave) =>
        leave.status === "APPROVED"
    ).length;


  const rejectedCount =
    leaves.filter(
      (leave) =>
        leave.status === "REJECTED"
    ).length;


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="leave-summary">


      {/* =====================================================
          TOTAL
          ===================================================== */}

      <div className="summary-card">

        <span>
          Total Leaves
        </span>

        <strong>
          {totalLeaves}
        </strong>

        <small>
          All leave requests
        </small>

      </div>


      {/* =====================================================
          PENDING
          ===================================================== */}

      <div className="summary-card">

        <span>
          Pending
        </span>

        <strong>
          {pendingCount}
        </strong>

        <small>
          Awaiting approval
        </small>

      </div>


      {/* =====================================================
          APPROVED
          ===================================================== */}

      <div className="summary-card">

        <span>
          Approved
        </span>

        <strong>
          {approvedCount}
        </strong>

        <small>
          Approved requests
        </small>

      </div>


      {/* =====================================================
          REJECTED
          ===================================================== */}

      <div className="summary-card">

        <span>
          Rejected
        </span>

        <strong>
          {rejectedCount}
        </strong>

        <small>
          Rejected requests
        </small>

      </div>


    </div>

  );

}


export default LeaveSummary;