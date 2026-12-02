import React from "react";

import "./NotificationDetails.css";


function NotificationDetails({
  notification,
  loading,
  onClose,
  onMarkAsRead,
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
  // SAFETY CHECK
  // =========================================================

  if (!notification) {
    return null;
  }


  const isRead =
    Boolean(
      notification.read
    );


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div
      className="notification-modal-overlay"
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
        className="notification-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-details-title"
      >

        {/* ===================================================
            MODAL HEADER
            =================================================== */}

        <div className="notification-modal-header">

          <div>

            <h2 id="notification-details-title">
              Notification Details
            </h2>

            <p>
              View complete information
              about this notification.
            </p>

          </div>


          <button
            type="button"
            className="notification-modal-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close notification details"
          >
            ×
          </button>

        </div>


        {/* ===================================================
            MODAL CONTENT
            =================================================== */}

        <div className="notification-details-content">

          {/* =================================================
              NOTIFICATION OVERVIEW
              ================================================= */}

          <div className="notification-details-overview">

            <div className="notification-details-icon">

              {notification.title
                ?.trim()
                ?.charAt(0)
                ?.toUpperCase() || "N"}

            </div>


            <div className="notification-details-heading">

              <h3>
                {notification.title ||
                  "Notification"}
              </h3>

              <span
                className={`notification-status-badge ${
                  isRead
                    ? "read"
                    : "unread"
                }`}
              >

                <span className="notification-status-dot">
                </span>

                {isRead
                  ? "Read"
                  : "Unread"}

              </span>

            </div>

          </div>


          {/* =================================================
              DETAILS GRID
              ================================================= */}

          <div className="notification-details-grid">

            {/* NOTIFICATION ID */}

            <div className="notification-detail-item">

              <span className="notification-detail-label">
                Notification ID
              </span>

              <strong>
                #{notification.id}
              </strong>

            </div>


            {/* EMPLOYEE ID */}

            <div className="notification-detail-item">

              <span className="notification-detail-label">
                Employee ID
              </span>

              <strong>
                {notification.employeeId !==
                  null &&
                  notification.employeeId !==
                    undefined
                  ? `#${notification.employeeId}`
                  : "—"}
              </strong>

            </div>


            {/* STATUS */}

            <div className="notification-detail-item">

              <span className="notification-detail-label">
                Status
              </span>

              <strong>
                {isRead
                  ? "Read"
                  : "Unread"}
              </strong>

            </div>


            {/* CREATED AT */}

            <div className="notification-detail-item">

              <span className="notification-detail-label">
                Created At
              </span>

              <strong>
                {formatTimestamp(
                  notification.createdAt
                )}
              </strong>

            </div>

          </div>


          {/* =================================================
              MESSAGE
              ================================================= */}

          <div className="notification-message-section">

            <span className="notification-detail-label">
              Message
            </span>

            <div className="notification-message-box">

              {notification.message ||
                "No message available."}

            </div>

          </div>

        </div>


        {/* ===================================================
            MODAL FOOTER
            =================================================== */}

        <div className="notification-modal-footer">

          {!isRead && (

            <button
              type="button"
              className="notification-mark-read-button"
              onClick={() =>
                onMarkAsRead(
                  notification
                )
              }
              disabled={loading}
            >
              {loading
                ? "Marking..."
                : "Mark as Read"}
            </button>

          )}


          <button
            type="button"
            className="notification-close-button"
            onClick={onClose}
            disabled={loading}
          >
            Close
          </button>

        </div>

      </div>

    </div>

  );

}


export default NotificationDetails;