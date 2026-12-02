import React from "react";

import "./AttendanceOverview.css";


/* =========================================================
   ATTENDANCE OVERVIEW
========================================================= */

function AttendanceOverview({
  data,
}) {

  const present =
    Number(data?.presentToday ?? 0);

  const absent =
    Number(data?.absentToday ?? 0);

  const total =
    present + absent;

  const percentage =
    total > 0
      ? Math.round(
          (present / total) * 100
        )
      : 0;


  return (

    <section className="attendance-overview dashboard-panel">


      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="attendance-overview-header">

        <div>

          <span className="attendance-overview-label">
            ATTENDANCE
          </span>

          <h2>
            Today's Attendance
          </h2>

        </div>

      </div>


      {/* ===================================================
          ATTENDANCE CONTENT
      =================================================== */}

      <div className="attendance-overview-content">


        {/* =================================================
            CIRCLE
        ================================================= */}

        <div
          className="attendance-circle"
          style={{
            "--attendance-percent":
              `${percentage * 3.6}deg`,
          }}
        >

          <div className="attendance-circle-inner">

            <strong>
              {percentage}%
            </strong>

            <span>
              Present
            </span>

          </div>

        </div>


        {/* =================================================
            NUMBERS
        ================================================= */}

        <div className="attendance-numbers">


          {/* ===============================================
              PRESENT
          =============================================== */}

          <div className="attendance-number-item">

            <span className="attendance-dot attendance-dot-present" />

            <div>

              <strong>
                {present}
              </strong>

              <small>
                Present
              </small>

            </div>

          </div>


          {/* ===============================================
              ABSENT
          =============================================== */}

          <div className="attendance-number-item">

            <span className="attendance-dot attendance-dot-absent" />

            <div>

              <strong>
                {absent}
              </strong>

              <small>
                Absent
              </small>

            </div>

          </div>


          {/* ===============================================
              TOTAL
          =============================================== */}

          <div className="attendance-number-item">

            <span className="attendance-dot attendance-dot-total" />

            <div>

              <strong>
                {total}
              </strong>

              <small>
                Recorded
              </small>

            </div>

          </div>


        </div>

      </div>

    </section>

  );

}


export default AttendanceOverview;