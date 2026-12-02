import React from "react";

import "./NotificationTable.css";


function NotificationTable({
  notifications,
  totalNotifications,
  unreadCount,
  loading,
  actionLoading,
  search,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onClearFilters,
  onViewDetails,
  onMarkAsRead,
  onRetry,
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
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }
    ).format(date);

  };


  // =========================================================
  // GET NOTIFICATION INITIAL
  // =========================================================

  const getNotificationInitial = (
    title
  ) => {

    if (!title) {
      return "N";
    }

    return title
      .trim()
      .charAt(0)
      .toUpperCase();

  };


  // =========================================================
  // ACTIVE FILTER CHECK
  // =========================================================

  const hasActiveFilters =
    Boolean(
      search.trim() ||
      statusFilter !== "ALL"
    );


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="notification-table-card">

      {/* =====================================================
          TABLE HEADER
          ===================================================== */}

      <div className="notification-table-header">

        <div>

          <h2>
            System Notifications
          </h2>

          <p>
            View recent notifications and
            manage unread alerts.
          </p>

        </div>


        <div className="notification-table-count">

          {notifications.length}{" "}
          {notifications.length === 1
            ? "Notification"
            : "Notifications"}

        </div>

      </div>


      {/* =====================================================
          FILTER BAR
          ===================================================== */}

      <div className="notification-filter-bar">

        {/* SEARCH */}

        <div className="notification-search-box">

          <span className="notification-search-icon">
            ⌕
          </span>

          <input
            type="text"
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value
              )
            }
            placeholder="Search notifications..."
            disabled={loading}
          />

        </div>


        {/* STATUS FILTER */}

        <select
          className="notification-status-filter"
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

          <option value="UNREAD">
            Unread
          </option>

          <option value="READ">
            Read
          </option>

        </select>


        {/* CLEAR FILTERS */}

        {hasActiveFilters && (

          <button
            type="button"
            className="notification-clear-button"
            onClick={
              onClearFilters
            }
            disabled={loading}
          >
            Clear Filters
          </button>

        )}

      </div>


      {/* =====================================================
          UNREAD INFORMATION
          ===================================================== */}

      {!loading &&
        totalNotifications > 0 && (

          <div className="notification-unread-info">

            <span className="notification-unread-dot">
            </span>

            <span>

              {unreadCount}{" "}
              {unreadCount === 1
                ? "unread notification"
                : "unread notifications"}

            </span>

          </div>

        )}


      {/* =====================================================
          LOADING
          ===================================================== */}

      {loading ? (

        <div className="notification-loading">

          <div className="notification-spinner">
          </div>

          <p>
            Loading notifications...
          </p>

        </div>

      ) : notifications.length === 0 ? (

        /* ===================================================
           EMPTY STATE
           =================================================== */

        <div className="notification-empty">

          <div className="notification-empty-icon">
            🔔
          </div>

          <h3>

            {hasActiveFilters
              ? "No Notifications Found"
              : totalNotifications === 0
                ? "No Notifications Available"
                : "No Matching Notifications"}

          </h3>

          <p>

            {hasActiveFilters
              ? "Try changing your search or filter."
              : totalNotifications === 0
                ? "New notifications will appear here when they are generated."
                : "There are no notifications matching the current criteria."}

          </p>


          {hasActiveFilters ? (

            <button
              type="button"
              className="notification-empty-button"
              onClick={
                onClearFilters
              }
            >
              Clear Filters
            </button>

          ) : totalNotifications === 0 ? (

            <button
              type="button"
              className="notification-empty-button"
              onClick={
                onRetry
              }
            >
              Refresh Notifications
            </button>

          ) : null}

        </div>

      ) : (

        /* ===================================================
           TABLE
           =================================================== */

        <div className="notification-table-wrapper">

          <table className="notification-table">

            <thead>

              <tr>

                <th>
                  ID
                </th>

                <th>
                  Notification
                </th>

                <th>
                  Message
                </th>

                <th>
                  Created
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {notifications.map(
                (notification) => {

                  const isRead =
                    Boolean(
                      notification.read
                    );

                  return (

                    <tr
                      key={
                        notification.id
                      }
                      className={
                        !isRead
                          ? "notification-unread-row"
                          : ""
                      }
                    >

                      {/* ID */}

                      <td>

                        <span className="notification-record-id">

                          #
                          {notification.id}

                        </span>

                      </td>


                      {/* NOTIFICATION */}

                      <td>

                        <div className="notification-info">

                          <span className="notification-icon">

                            {getNotificationInitial(
                              notification.title
                            )}

                          </span>


                          <div>

                            <strong
                              title={
                                notification.title ||
                                ""
                              }
                            >
                              {notification.title ||
                                "Notification"}
                            </strong>

                            <small>
                              Notification
                            </small>

                          </div>

                        </div>

                      </td>


                      {/* MESSAGE */}

                      <td>

                        <span
                          className="notification-message"
                          title={
                            notification.message ||
                            ""
                          }
                        >

                          {notification.message ||
                            "—"}

                        </span>

                      </td>


                      {/* CREATED */}

                      <td>

                        <span className="notification-created-at">

                          {formatTimestamp(
                            notification.createdAt
                          )}

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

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

                      </td>


                      {/* ACTION */}

                      <td>

                        <div className="notification-row-actions">

                          <button
                            type="button"
                            className="notification-view-button"
                            onClick={() =>
                              onViewDetails(
                                notification
                              )
                            }
                            disabled={
                              actionLoading
                            }
                            title="View notification details"
                          >
                            View
                          </button>


                          {!isRead && (

                            <button
                              type="button"
                              className="notification-read-button"
                              onClick={() =>
                                onMarkAsRead(
                                  notification
                                )
                              }
                              disabled={
                                actionLoading
                              }
                              title="Mark notification as read"
                            >
                              Mark Read
                            </button>

                          )}

                        </div>

                      </td>

                    </tr>

                  );

                }
              )}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}


export default NotificationTable;