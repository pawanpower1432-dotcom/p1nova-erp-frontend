import React from "react";

import "./HolidayTable.css";


function HolidayTable({
  holidays,
  totalHolidays,
  loading,
  search,
  typeFilter,
  actionLoading,
  onSearchChange,
  onTypeChange,
  onAddHoliday,
  onEdit,
  onDelete,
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
    ] = date.split("-").map(Number);

    const localDate =
      new Date(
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
  // TYPE LABEL
  // =========================================================

  const getTypeLabel = (type) => {

    switch (type) {

      case "NATIONAL":
        return "National";

      case "FESTIVAL":
        return "Festival";

      case "COMPANY":
        return "Company";

      default:
        return type || "—";

    }

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="holiday-table-card">

      {/* =====================================================
          TABLE HEADER
          ===================================================== */}

      <div className="holiday-table-header">

        <div>

          <h2>
            Holiday Calendar
          </h2>

          <p>
            View and manage company holidays.
          </p>

        </div>


        <div className="holiday-table-count">

          {holidays.length}{" "}
          {holidays.length === 1
            ? "Holiday"
            : "Holidays"}

        </div>

      </div>


      {/* =====================================================
          FILTER BAR
          ===================================================== */}

      <div className="holiday-filter-bar">

        <div className="holiday-search-box">

          <span className="holiday-search-icon">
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
            placeholder="Search holidays..."
            disabled={loading}
          />

        </div>


        <select
          className="holiday-type-filter"
          value={typeFilter}
          onChange={(event) =>
            onTypeChange(
              event.target.value
            )
          }
          disabled={loading}
        >

          <option value="ALL">
            All Types
          </option>

          <option value="NATIONAL">
            National
          </option>

          <option value="FESTIVAL">
            Festival
          </option>

          <option value="COMPANY">
            Company
          </option>

        </select>

      </div>


      {/* =====================================================
          LOADING
          ===================================================== */}

      {loading ? (

        <div className="holiday-loading">

          <div className="holiday-spinner"></div>

          <p>
            Loading holiday calendar...
          </p>

        </div>

      ) : holidays.length === 0 ? (

        /* ===================================================
           EMPTY STATE
           =================================================== */

        <div className="holiday-empty">

          <div className="holiday-empty-icon">
            📅
          </div>

          <h3>

            {search ||
            typeFilter !== "ALL"
              ? "No Holidays Found"
              : "No Holidays Available"}

          </h3>

          <p>

            {search ||
            typeFilter !== "ALL"
              ? "Try changing your search or filter."
              : "Add a holiday to start building the company calendar."}

          </p>


          {!search &&
            typeFilter === "ALL" && (

              <button
                type="button"
                className="holiday-empty-button"
                onClick={onAddHoliday}
                disabled={actionLoading}
              >
                + Add Holiday
              </button>

            )}

        </div>

      ) : (

        /* ===================================================
           TABLE
           =================================================== */

        <div className="holiday-table-wrapper">

          <table className="holiday-table">

            <thead>

              <tr>

                <th>
                  ID
                </th>

                <th>
                  Holiday
                </th>

                <th>
                  Date
                </th>

                <th>
                  Type
                </th>

                <th>
                  Description
                </th>

                <th>
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {holidays.map(
                (holiday) => (

                  <tr
                    key={holiday.id}
                  >

                    {/* ID */}

                    <td>

                      <span className="holiday-record-id">
                        #{holiday.id}
                      </span>

                    </td>


                    {/* HOLIDAY */}

                    <td>

                      <div className="holiday-name-cell">

                        <span className="holiday-calendar-icon">
                          📅
                        </span>

                        <div>

                          <strong>
                            {holiday.name}
                          </strong>

                          <small>
                            Holiday
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* DATE */}

                    <td>

                      <span className="holiday-date">

                        {formatDate(
                          holiday.date
                        )}

                      </span>

                    </td>


                    {/* TYPE */}

                    <td>

                      <span
                        className={`holiday-type-badge ${
                          holiday.type
                            ?.toLowerCase() || ""
                        }`}
                      >

                        <span className="holiday-type-dot">
                        </span>

                        {getTypeLabel(
                          holiday.type
                        )}

                      </span>

                    </td>


                    {/* DESCRIPTION */}

                    <td>

                      <span
                        className="holiday-description"
                        title={
                          holiday.description ||
                          ""
                        }
                      >

                        {holiday.description ||
                          "—"}

                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="holiday-row-actions">

                        <button
                          type="button"
                          className="holiday-edit-button"
                          onClick={() =>
                            onEdit(holiday)
                          }
                          disabled={
                            actionLoading
                          }
                          title="Edit holiday"
                        >
                          Edit
                        </button>


                        <button
                          type="button"
                          className="holiday-delete-button"
                          onClick={() =>
                            onDelete(holiday)
                          }
                          disabled={
                            actionLoading
                          }
                          title="Delete holiday"
                        >
                          Delete
                        </button>

                      </div>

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


export default HolidayTable;