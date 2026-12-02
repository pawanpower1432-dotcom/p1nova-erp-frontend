import React, { useCallback, useEffect, useState } from "react";
import "./WeeklyOff.css";

import {
  getWeeklyOff,
  generateWeeklyOff,
} from "../../services/weeklyOffService";


function WeeklyOff() {

  // =========================================================
  // STATE
  // =========================================================

  const [weeklyOffs, setWeeklyOffs] = useState([]);

  const [weekStartDate, setWeekStartDate] =
    useState(getCurrentMonday());

  const [loading, setLoading] =
    useState(false);

  const [generating, setGenerating] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");


  // =========================================================
  // GET CURRENT MONDAY
  // =========================================================
  // Timezone-safe.
  // Does NOT use toISOString().
  // Always returns YYYY-MM-DD.
  // =========================================================

  function getCurrentMonday() {

    const today = new Date();

    const day = today.getDay();

    const difference =
      day === 0
        ? -6
        : 1 - day;

    const monday =
      new Date(today);

    monday.setDate(
      today.getDate() + difference
    );

    return formatLocalDate(monday);
  }


  // =========================================================
  // FORMAT LOCAL DATE
  // =========================================================

  function formatLocalDate(date) {

    const year =
      date.getFullYear();

    const month =
      String(
        date.getMonth() + 1
      ).padStart(2, "0");

    const day =
      String(
        date.getDate()
      ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }


  // =========================================================
  // LOAD WEEKLY OFF
  // =========================================================

  const loadWeeklyOff = useCallback(async () => {

    try {

      setLoading(true);

      setError("");

      setSuccess("");

      const data =
        await getWeeklyOff(
          weekStartDate
        );

      setWeeklyOffs(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load weekly off error:",
        err
      );

      setWeeklyOffs([]);

      setError(
        err?.message ||
        "Unable to load weekly off schedule."
      );

    } finally {

      setLoading(false);

    }
  }, [weekStartDate]);


  // =========================================================
  // LOAD WHEN WEEK CHANGES
  // =========================================================

  useEffect(() => {

    loadWeeklyOff();

  }, [weekStartDate, loadWeeklyOff]);


  // =========================================================
  // FORMAT DISPLAY DATE
  // =========================================================

  const formatDate = (date) => {

    if (!date) {
      return "—";
    }

    const parts =
      date.split("-");

    if (parts.length !== 3) {
      return date;
    }

    const [
      year,
      month,
      day
    ] = parts.map(Number);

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
  // CHANGE WEEK
  // =========================================================

  const changeWeek = (weeks) => {

    const [
      year,
      month,
      day
    ] =
      weekStartDate
        .split("-")
        .map(Number);

    const current =
      new Date(
        year,
        month - 1,
        day
      );

    current.setDate(
      current.getDate() +
      weeks * 7
    );

    setWeekStartDate(
      formatLocalDate(current)
    );
  };


  // =========================================================
  // GO TO CURRENT WEEK
  // =========================================================

  const goToCurrentWeek = () => {

    setWeekStartDate(
      getCurrentMonday()
    );
  };


  // =========================================================
  // GENERATE WEEKLY OFF
  // =========================================================
  // Backend:
  // POST /api/weekly-off/generate
  // ?weekStartDate=YYYY-MM-DD
  // =========================================================

  const handleGenerate = async () => {

    try {

      setGenerating(true);

      setError("");

      setSuccess("");

      const data =
        await generateWeeklyOff(
          weekStartDate
        );


      // Backend returns generated records.
      // Use them directly instead of making
      // another GET request.

      setWeeklyOffs(
        Array.isArray(data)
          ? data
          : []
      );


      setSuccess(
        `Weekly off schedule generated successfully for ${formatDate(
          weekStartDate
        )}.`
      );

    } catch (err) {

      console.error(
        "Generate weekly off error:",
        err
      );

      setError(
        err?.message ||
        "Unable to generate weekly off schedule."
      );

    } finally {

      setGenerating(false);

    }
  };


  // =========================================================
  // REFRESH
  // =========================================================

  const handleRefresh = async () => {

    setSuccess("");

    await loadWeeklyOff();

  };


  // =========================================================
  // SUMMARY
  // =========================================================

  const totalEmployees =
    weeklyOffs.length;

  const saturdayCount =
    weeklyOffs.filter(
      (item) =>
        item.weekOffDay ===
        "SATURDAY"
    ).length;

  const sundayCount =
    weeklyOffs.filter(
      (item) =>
        item.weekOffDay ===
        "SUNDAY"
    ).length;


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="weekly-off-page">


      {/* =====================================================
          PAGE HEADER
      ====================================================== */}

      <div className="weekly-off-header">

        <div className="weekly-off-title-section">

          <h1>
            Weekly Off Schedule
          </h1>

          <p>
            Manage and view employee weekly
            off schedules.
          </p>

        </div>


        {/* ===================================================
            WEEK CONTROLS
        ==================================================== */}

        <div className="week-controls">

          <button
            type="button"
            className="week-control-button"
            onClick={() =>
              changeWeek(-1)
            }
            disabled={
              loading ||
              generating
            }
          >
            ← Previous
          </button>


          <button
            type="button"
            className="week-control-button current-week-button"
            onClick={
              goToCurrentWeek
            }
            disabled={
              loading ||
              generating
            }
          >
            Current Week
          </button>


          <button
            type="button"
            className="week-control-button"
            onClick={() =>
              changeWeek(1)
            }
            disabled={
              loading ||
              generating
            }
          >
            Next →
          </button>


          <button
            type="button"
            className="weekly-off-generate-btn"
            onClick={
              handleGenerate
            }
            disabled={
              loading ||
              generating
            }
          >

            {generating
              ? "Generating..."
              : "Generate Weekly Off"}

          </button>

        </div>

      </div>


      {/* =====================================================
          SUCCESS MESSAGE
      ====================================================== */}

      {success && (

        <div className="weekly-off-success">

          <span className="weekly-off-success-icon">
            ✓
          </span>

          <div>
            <strong>
              Success
            </strong>

            <p>
              {success}
            </p>
          </div>

        </div>

      )}


      {/* =====================================================
          ERROR MESSAGE
      ====================================================== */}

      {error && (

        <div className="weekly-off-error">

          <span className="weekly-off-error-icon">
            !
          </span>

          <div>

            <strong>
              Unable to load schedule
            </strong>

            <p>
              {error}
            </p>

          </div>

        </div>

      )}


      {/* =====================================================
          WEEK SUMMARY
      ====================================================== */}

      <div className="week-info-card">


        {/* WEEK START */}

        <div className="week-info-item">

          <span>
            Week Starting
          </span>

          <strong>
            {formatDate(
              weekStartDate
            )}
          </strong>

        </div>


        {/* TOTAL */}

        <div className="week-info-item">

          <span>
            Total Employees
          </span>

          <strong>
            {totalEmployees}
          </strong>

        </div>


        {/* SATURDAY */}

        <div className="week-info-item">

          <span>
            Saturday Off
          </span>

          <strong>
            {saturdayCount}
          </strong>

        </div>


        {/* SUNDAY */}

        <div className="week-info-item">

          <span>
            Sunday Off
          </span>

          <strong>
            {sundayCount}
          </strong>

        </div>

      </div>


      {/* =====================================================
          TABLE CARD
      ====================================================== */}

      <div className="weekly-off-table-card">


        {/* ===================================================
            TABLE HEADER
        ==================================================== */}

        <div className="weekly-off-table-header">

          <div>

            <h2>
              Employee Schedule
            </h2>

            <p>
              Weekly off details for the
              selected week.
            </p>

          </div>


          <div className="schedule-header-actions">


            {/* =====================================================
    RECORD COUNT + REFRESH
====================================================== */}

            {!loading && weeklyOffs.length > 0 && (

              <div className="schedule-count">

                <span>
                  {weeklyOffs.length}{" "}
                  {weeklyOffs.length === 1
                    ? "Employee"
                    : "Employees"}
                </span>

                <button
                  type="button"
                  className="weekly-off-refresh-btn"
                  onClick={loadWeeklyOff}
                  disabled={loading}
                  title="Refresh schedule"
                  aria-label="Refresh weekly off schedule"
                >
                  ↻
                </button>

              </div>

            )}


            {/* REFRESH */}

            <button
              type="button"
              className="weekly-off-refresh-btn"
              onClick={
                handleRefresh
              }
              disabled={
                loading ||
                generating
              }
              title="Refresh schedule"
            >

              ↻

            </button>

          </div>

        </div>


        {/* ===================================================
            LOADING STATE
        ==================================================== */}

        {loading ? (

          <div className="weekly-off-loading">

            <div className="weekly-off-spinner"></div>

            <p>
              Loading weekly off schedule...
            </p>

          </div>


        ) : generating ? (

          /* =================================================
             GENERATING STATE
          ================================================== */

          <div className="weekly-off-loading">

            <div className="weekly-off-spinner"></div>

            <p>
              Generating weekly off schedule...
            </p>

          </div>


        ) : weeklyOffs.length === 0 ? (

          /* =================================================
             EMPTY STATE
          ================================================== */

          <div className="weekly-off-empty">

            <div className="weekly-off-empty-icon">
              📅
            </div>

            <h3>
              No Weekly Off Records
            </h3>

            <p>
              No weekly off schedule is
              available for this week.
            </p>


            <button
              type="button"
              onClick={
                handleGenerate
              }
              className="empty-state-button"
            >
              Generate Weekly Off
            </button>

          </div>


        ) : (

          /* =================================================
             TABLE
          ================================================== */

          <div className="weekly-off-table-wrapper">

            <table className="weekly-off-table">


              {/* =================================================
                  TABLE HEAD
              ================================================== */}

              <thead>

                <tr>

                  <th>
                    ID
                  </th>

                  <th>
                    Employee
                  </th>

                  <th>
                    Employee ID
                  </th>

                  <th>
                    Week Start
                  </th>

                  <th>
                    Weekly Off
                  </th>

                </tr>

              </thead>


              {/* =================================================
                  TABLE BODY
              ================================================== */}

              <tbody>

                {weeklyOffs.map(
                  (record) => (

                    <tr
                      key={
                        record.id
                      }
                    >


                      {/* ID */}

                      <td>

                        <span className="record-id">

                          {record.id}

                        </span>

                      </td>


                      {/* EMPLOYEE */}

                      <td>

                        <div className="employee-name">

                          <span className="employee-avatar">

                            {record.employeeName
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "?"}

                          </span>

                          <span className="employee-name-text">

                            {record.employeeName ||
                              "Unknown Employee"}

                          </span>

                        </div>

                      </td>


                      {/* EMPLOYEE ID */}

                      <td>

                        <span className="employee-id">

                          {record.employeeId}

                        </span>

                      </td>


                      {/* WEEK START */}

                      <td>

                        <span className="week-start-date">

                          {formatDate(
                            record.weekStartDate
                          )}

                        </span>

                      </td>


                      {/* WEEKLY OFF */}

                      <td>

                        <span
                          className={`weekly-off-badge ${record.weekOffDay ===
                              "SATURDAY"
                              ? "saturday"
                              : "sunday"
                            }`}
                        >

                          <span className="weekly-off-dot">
                          </span>

                          {record.weekOffDay}

                        </span>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}


export default WeeklyOff;