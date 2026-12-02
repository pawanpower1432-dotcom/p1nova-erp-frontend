import React from "react";

import "./AuditLogDetails.css";


function AuditLogDetails({
  auditLog,
  onClose,
}) {

  // =========================================================
  // FORMAT TIMESTAMP
  // =========================================================

  const formatTimestamp = (timestamp) => {

    if (!timestamp) {
      return "—";
    }

    const date =
      new Date(timestamp);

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
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }
    ).format(date);

  };


  // =========================================================
  // FORMAT LABEL
  // =========================================================

  const formatLabel = (value) => {

    if (!value) {
      return "—";
    }

    return String(value)
      .toLowerCase()
      .replace(
        /\b\w/g,
        (character) =>
          character.toUpperCase()
      );

  };


  // =========================================================
  // ACTION CLASS
  // =========================================================

  const getActionClass = (action) => {

    return (
      action
        ?.toLowerCase()
        .replace(
          /[^a-z0-9_-]/g,
          "-"
        ) || "unknown"
    );

  };


  // =========================================================
  // SAFETY CHECK
  // =========================================================

  if (!auditLog) {
    return null;
  }


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div
      className="audit-log-modal-overlay"
      onMouseDown={(event) => {

        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }

      }}
    >

      <div
        className="audit-log-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-log-details-title"
      >

        {/* ===================================================
            MODAL HEADER
            =================================================== */}

        <div className="audit-log-modal-header">

          <div>

            <h2 id="audit-log-details-title">
              Audit Log Details
            </h2>

            <p>
              Complete information about
              this recorded system activity.
            </p>

          </div>


          <button
            type="button"
            className="audit-log-modal-close"
            onClick={onClose}
            aria-label="Close audit log details"
          >
            ×
          </button>

        </div>


        {/* ===================================================
            MODAL CONTENT
            =================================================== */}

        <div className="audit-log-details-content">

          {/* =================================================
              LOG ID + ACTION
              ================================================= */}

          <div className="audit-log-details-top">

            <div>

              <span className="audit-log-details-label">
                Log ID
              </span>

              <strong className="audit-log-details-id">
                #{auditLog.id}
              </strong>

            </div>


            <span
              className={`audit-log-action-badge ${getActionClass(
                auditLog.action
              )}`}
            >

              <span className="audit-log-action-dot">
              </span>

              {formatLabel(
                auditLog.action
              )}

            </span>

          </div>


          {/* =================================================
              DETAILS GRID
              ================================================= */}

          <div className="audit-log-details-grid">

            {/* USERNAME */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Username
              </span>

              <strong>
                {auditLog.username ||
                  "System"}
              </strong>

            </div>


            {/* ACTION */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Action
              </span>

              <strong>
                {formatLabel(
                  auditLog.action
                )}
              </strong>

            </div>


            {/* MODULE */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Module
              </span>

              <strong>
                {formatLabel(
                  auditLog.module
                )}
              </strong>

            </div>


            {/* ENTITY NAME */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Entity
              </span>

              <strong>
                {auditLog.entityName ||
                  "—"}
              </strong>

            </div>


            {/* ENTITY ID */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Entity ID
              </span>

              <strong>
                {auditLog.entityId !==
                  null &&
                  auditLog.entityId !==
                    undefined
                  ? `#${auditLog.entityId}`
                  : "—"}
              </strong>

            </div>


            {/* TIMESTAMP */}

            <div className="audit-log-detail-item">

              <span className="audit-log-detail-label">
                Timestamp
              </span>

              <strong>
                {formatTimestamp(
                  auditLog.timestamp
                )}
              </strong>

            </div>

          </div>


          {/* =================================================
              DESCRIPTION
              ================================================= */}

          <div className="audit-log-description-section">

            <span className="audit-log-detail-label">
              Description
            </span>

            <div className="audit-log-description-box">

              {auditLog.description ||
                "No description available."}

            </div>

          </div>

        </div>


        {/* ===================================================
            MODAL FOOTER
            =================================================== */}

        <div className="audit-log-modal-footer">

          <button
            type="button"
            className="audit-log-close-button"
            onClick={onClose}
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );

}


export default AuditLogDetails;