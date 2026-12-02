import React from "react";

import "./AuditLogTable.css";


function AuditLogTable({
  auditLogs,
  totalLogs,
  loading,
  search,
  actionFilter,
  moduleFilter,
  actionOptions,
  moduleOptions,
  onSearchChange,
  onActionChange,
  onModuleChange,
  onClearFilters,
  onViewDetails,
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
  // ACTION LABEL
  // =========================================================

  const getActionLabel = (action) => {

    if (!action) {
      return "Unknown";
    }

    return action
      .toLowerCase()
      .replace(
        /\b\w/g,
        (character) =>
          character.toUpperCase()
      );

  };


  // =========================================================
  // MODULE LABEL
  // =========================================================

  const getModuleLabel = (module) => {

    if (!module) {
      return "—";
    }

    return module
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
  // ACTIVE FILTER CHECK
  // =========================================================

  const hasActiveFilters =
    Boolean(
      search.trim() ||
      actionFilter !== "ALL" ||
      moduleFilter !== "ALL"
    );


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="audit-log-table-card">

      {/* =====================================================
          TABLE HEADER
          ===================================================== */}

      <div className="audit-log-table-header">

        <div>

          <h2>
            System Activity
          </h2>

          <p>
            Review recorded activities
            performed across the ERP system.
          </p>

        </div>


        <div className="audit-log-table-count">

          {auditLogs.length}{" "}
          {auditLogs.length === 1
            ? "Log"
            : "Logs"}

        </div>

      </div>


      {/* =====================================================
          FILTER BAR
          ===================================================== */}

      <div className="audit-log-filter-bar">

        {/* SEARCH */}

        <div className="audit-log-search-box">

          <span className="audit-log-search-icon">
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
            placeholder="Search audit logs..."
            disabled={loading}
          />

        </div>


        {/* ACTION FILTER */}

        <select
          className="audit-log-filter-select"
          value={actionFilter}
          onChange={(event) =>
            onActionChange(
              event.target.value
            )
          }
          disabled={loading}
        >

          <option value="ALL">
            All Actions
          </option>

          {actionOptions.map(
            (action) => (

              <option
                key={action}
                value={action}
              >
                {getActionLabel(
                  action
                )}
              </option>

            )
          )}

        </select>


        {/* MODULE FILTER */}

        <select
          className="audit-log-filter-select audit-log-module-filter"
          value={moduleFilter}
          onChange={(event) =>
            onModuleChange(
              event.target.value
            )
          }
          disabled={loading}
        >

          <option value="ALL">
            All Modules
          </option>

          {moduleOptions.map(
            (module) => (

              <option
                key={module}
                value={module}
              >
                {getModuleLabel(
                  module
                )}
              </option>

            )
          )}

        </select>


        {/* CLEAR FILTERS */}

        {hasActiveFilters && (

          <button
            type="button"
            className="audit-log-clear-button"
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
          LOADING
          ===================================================== */}

      {loading ? (

        <div className="audit-log-loading">

          <div className="audit-log-spinner"></div>

          <p>
            Loading audit logs...
          </p>

        </div>

      ) : auditLogs.length === 0 ? (

        /* ===================================================
           EMPTY STATE
           =================================================== */

        <div className="audit-log-empty">

          <div className="audit-log-empty-icon">
            ◷
          </div>

          <h3>

            {hasActiveFilters
              ? "No Audit Logs Found"
              : totalLogs === 0
                ? "No Audit Logs Available"
                : "No Matching Audit Logs"}

          </h3>

          <p>

            {hasActiveFilters
              ? "Try changing your search or filters."
              : totalLogs === 0
                ? "System activities will appear here once they are recorded."
                : "There are no audit logs matching the current criteria."}

          </p>


          {hasActiveFilters ? (

            <button
              type="button"
              className="audit-log-empty-button"
              onClick={
                onClearFilters
              }
            >
              Clear Filters
            </button>

          ) : totalLogs === 0 ? (

            <button
              type="button"
              className="audit-log-empty-button"
              onClick={
                onRetry
              }
            >
              Refresh Logs
            </button>

          ) : null}

        </div>

      ) : (

        /* ===================================================
           TABLE
           =================================================== */

        <div className="audit-log-table-wrapper">

          <table className="audit-log-table">

            <thead>

              <tr>

                <th>
                  ID
                </th>

                <th>
                  User
                </th>

                <th>
                  Action
                </th>

                <th>
                  Module
                </th>

                <th>
                  Entity
                </th>

                <th>
                  Description
                </th>

                <th>
                  Timestamp
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {auditLogs.map(
                (auditLog) => (

                  <tr
                    key={auditLog.id}
                  >

                    {/* ID */}

                    <td>

                      <span className="audit-log-record-id">
                        #{auditLog.id}
                      </span>

                    </td>


                    {/* USER */}

                    <td>

                      <div className="audit-log-user-cell">

                        <span className="audit-log-user-icon">
                          👤
                        </span>

                        <div>

                          <strong>
                            {auditLog.username ||
                              "System"}
                          </strong>

                          <small>
                            User
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* ACTION */}

                    <td>

                      <span
                        className={`audit-log-action-badge ${getActionClass(
                          auditLog.action
                        )}`}
                      >

                        <span className="audit-log-action-dot">
                        </span>

                        {getActionLabel(
                          auditLog.action
                        )}

                      </span>

                    </td>


                    {/* MODULE */}

                    <td>

                      <span className="audit-log-module-badge">

                        {getModuleLabel(
                          auditLog.module
                        )}

                      </span>

                    </td>


                    {/* ENTITY */}

                    <td>

                      <div className="audit-log-entity-cell">

                        <strong
                          title={
                            auditLog.entityName ||
                            ""
                          }
                        >
                          {auditLog.entityName ||
                            "—"}
                        </strong>

                        {auditLog.entityId !==
                          null &&
                          auditLog.entityId !==
                            undefined && (

                            <small>
                              ID #{auditLog.entityId}
                            </small>

                          )}

                      </div>

                    </td>


                    {/* DESCRIPTION */}

                    <td>

                      <span
                        className="audit-log-description"
                        title={
                          auditLog.description ||
                          ""
                        }
                      >

                        {auditLog.description ||
                          "—"}

                      </span>

                    </td>


                    {/* TIMESTAMP */}

                    <td>

                      <span className="audit-log-timestamp">

                        {formatTimestamp(
                          auditLog.timestamp
                        )}

                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <button
                        type="button"
                        className="audit-log-view-button"
                        onClick={() =>
                          onViewDetails(
                            auditLog
                          )
                        }
                        disabled={loading}
                        title="View audit log details"
                      >
                        View
                      </button>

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


export default AuditLogTable;