import React from "react";

import "./DashboardStats.css";


/* =========================================================
   DASHBOARD STATISTICS
========================================================= */

function DashboardStats({
  data,
}) {

  return (

    <section className="dashboard-stats">


      {/* ===================================================
          TOTAL EMPLOYEES
      =================================================== */}

      <StatCard
        title="Total Employees"
        value={
          data?.totalEmployees ?? 0
        }
        icon="♙"
        type="employee"
      />


      {/* ===================================================
          PRESENT TODAY
      =================================================== */}

      <StatCard
        title="Present Today"
        value={
          data?.presentToday ?? 0
        }
        icon="✓"
        type="attendance"
      />


      {/* ===================================================
          ABSENT TODAY
      =================================================== */}

      <StatCard
        title="Absent Today"
        value={
          data?.absentToday ?? 0
        }
        icon="!"
        type="absent"
      />


      {/* ===================================================
          PENDING LEAVES
      =================================================== */}

      <StatCard
        title="Pending Leaves"
        value={
          data?.pendingLeaves ?? 0
        }
        icon="◫"
        type="leave"
      />

    </section>

  );

}


/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  title,
  value,
  icon,
  type,
}) {

  return (

    <article
      className={`dashboard-stat-card dashboard-stat-${type}`}
    >

      <div className="dashboard-stat-top">

        <div className="dashboard-stat-content">

          <span className="dashboard-stat-title">
            {title}
          </span>

          <strong className="dashboard-stat-value">
            {value}
          </strong>

        </div>


        <div className="dashboard-stat-icon">
          {icon}
        </div>

      </div>

    </article>

  );

}


export default DashboardStats;