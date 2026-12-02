import React from "react";
import "./ReportHeader.css";

function ReportHeader() {
  return (
    <header className="report-header">

      <div className="report-header-content">

        {/* LEFT */}
        <div className="report-header-text">

          <span className="report-header-eyebrow">
            ORGANIZATION INSIGHTS
          </span>

          <h1>Reports</h1>

          <p>
            Review employee, attendance, leave and payroll insights.
          </p>

        </div>


        {/* RIGHT — ICON + NAME ONLY */}
        <div className="report-header-stats">

          <div className="report-stat-tower employees">
            <div className="report-stat-icon">👥</div>
            <strong>EMPLOYEES</strong>
          </div>

          <div className="report-stat-tower attendance">
            <div className="report-stat-icon">✓</div>
            <strong>ATTENDANCE</strong>
          </div>

          <div className="report-stat-tower leaves">
            <div className="report-stat-icon">▦</div>
            <strong>LEAVES</strong>
          </div>

          <div className="report-stat-tower payroll">
            <div className="report-stat-icon">₹</div>
            <strong>PAYROLL</strong>
          </div>

        </div>

      </div>

    </header>
  );
}

export default ReportHeader;