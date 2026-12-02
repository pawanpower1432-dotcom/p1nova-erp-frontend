import React from "react";

import "./AuditLogSummary.css";


function AuditLogSummary({
  totalLogs,
  createCount,
  updateCount,
  deleteCount,
}) {

  return (

    <div className="audit-log-summary">

      {/* TOTAL */}

      <div className="audit-log-summary-card">

        <span className="audit-log-summary-label">
          Total Logs
        </span>

        <strong>
          {totalLogs}
        </strong>

        <small>
          Recorded system activities
        </small>

      </div>


      {/* CREATE */}

      <div className="audit-log-summary-card">

        <span className="audit-log-summary-label">
          Create
        </span>

        <strong>
          {createCount}
        </strong>

        <small>
          Records created
        </small>

      </div>


      {/* UPDATE */}

      <div className="audit-log-summary-card">

        <span className="audit-log-summary-label">
          Update
        </span>

        <strong>
          {updateCount}
        </strong>

        <small>
          Records updated
        </small>

      </div>


      {/* DELETE */}

      <div className="audit-log-summary-card">

        <span className="audit-log-summary-label">
          Delete
        </span>

        <strong>
          {deleteCount}
        </strong>

        <small>
          Records deleted
        </small>

      </div>

    </div>

  );

}


export default AuditLogSummary;