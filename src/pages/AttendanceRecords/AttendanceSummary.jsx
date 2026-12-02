import React from "react";

import "./AttendanceSummary.css";


function AttendanceSummary({
  totalRecords,
  presentCount,
  halfDayCount,
  weekOffCount,
}) {

  return (

    <div className="attendance-summary">

      {/* =====================================================
          TOTAL RECORDS
      ===================================================== */}

      <div className="summary-card summary-total">

        <div className="summary-icon">
          ▦
        </div>

        <div className="summary-content">

          <span>
            Total Records
          </span>

          <strong>
            {totalRecords}
          </strong>

          <small>
            Attendance records
          </small>

        </div>

      </div>


      {/* =====================================================
          PRESENT
      ===================================================== */}

      <div className="summary-card summary-present">

        <div className="summary-icon">
          ✓
        </div>

        <div className="summary-content">

          <span>
            Present
          </span>

          <strong>
            {presentCount}
          </strong>

          <small>
            Full-day attendance
          </small>

        </div>

      </div>


      {/* =====================================================
          HALF DAY
      ===================================================== */}

      <div className="summary-card summary-half-day">

        <div className="summary-icon">
          ◷
        </div>

        <div className="summary-content">

          <span>
            Half Day
          </span>

          <strong>
            {halfDayCount}
          </strong>

          <small>
            Less than 4 hours
          </small>

        </div>

      </div>


      {/* =====================================================
          WEEK OFF
      ===================================================== */}

      <div className="summary-card summary-week-off">

        <div className="summary-icon">
          ◫
        </div>

        <div className="summary-content">

          <span>
            Week Off
          </span>

          <strong>
            {weekOffCount}
          </strong>

          <small>
            Weekly off records
          </small>

        </div>

      </div>

    </div>

  );

}


export default AttendanceSummary;