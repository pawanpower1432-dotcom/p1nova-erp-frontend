import React from "react";

import "./ReportSummary.css";


function ReportSummary({
  report = null,
}) {


  /* =========================================================
     SAFE VALUE
  ========================================================= */

  const getValue = (value) => {

    if (
      value === null ||
      value === undefined
    ) {
      return 0;
    }

    return value;

  };


  /* =========================================================
     FORMAT MONEY
  ========================================================= */

  const formatMoney = (value) => {

    const amount =
      Number(getValue(value));

    if (Number.isNaN(amount)) {
      return "₹0.00";
    }

    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    ).format(amount);

  };


  /* =========================================================
     SUMMARY DATA
  ========================================================= */

  const totalEmployees =
    getValue(report?.totalEmployees);

  const totalAttendanceRecords =
    getValue(
      report?.totalAttendanceRecords
    );

  const totalLeaves =
    getValue(report?.totalLeaves);

  const totalPayrolls =
    getValue(report?.totalPayrolls);

  const paidPayrolls =
    getValue(report?.paidPayrolls);

  const generatedPayrolls =
    getValue(
      report?.generatedPayrolls
    );

  const totalMonthlySalary =
    getValue(
      report?.totalMonthlySalary
    );


  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <section className="report-summary">


      {/* =====================================================
          SECTION HEADER
      ===================================================== */}

      <div className="report-summary-heading">

        <div>

          <span className="report-summary-label">
            REPORT OVERVIEW
          </span>

          <h2>
            Organization Summary
          </h2>

          <p>
            A quick overview of employees,
            attendance, leaves and payroll.
          </p>

        </div>

      </div>


      {/* =====================================================
          SUMMARY GRID
      ===================================================== */}

      <div className="report-summary-grid">


        {/* ===================================================
            EMPLOYEES
        =================================================== */}

        <article className="summary-card summary-card-employees">

          <div className="summary-card-top">

            <div className="summary-card-icon">
              👥
            </div>

            <span className="summary-card-label">
              EMPLOYEES
            </span>

          </div>


          <div className="summary-card-value">

            <strong>
              {totalEmployees}
            </strong>

            <span>
              Total Employees
            </span>

          </div>

        </article>


        {/* ===================================================
            ATTENDANCE
        =================================================== */}

        <article className="summary-card summary-card-attendance">

          <div className="summary-card-top">

            <div className="summary-card-icon">
              ✓
            </div>

            <span className="summary-card-label">
              ATTENDANCE
            </span>

          </div>


          <div className="summary-card-value">

            <strong>
              {totalAttendanceRecords}
            </strong>

            <span>
              Attendance Records
            </span>

          </div>

        </article>


        {/* ===================================================
            LEAVES
        =================================================== */}

        <article className="summary-card summary-card-leaves">

          <div className="summary-card-top">

            <div className="summary-card-icon">
              📅
            </div>

            <span className="summary-card-label">
              LEAVES
            </span>

          </div>


          <div className="summary-card-value">

            <strong>
              {totalLeaves}
            </strong>

            <span>
              Leave Records
            </span>

          </div>

        </article>


        {/* ===================================================
            PAYROLL
        =================================================== */}

        <article className="summary-card summary-card-payroll">

          <div className="summary-card-top">

            <div className="summary-card-icon">
              ₹
            </div>

            <span className="summary-card-label">
              PAYROLL
            </span>

          </div>


          <div className="summary-card-value">

            <strong>
              {totalPayrolls}
            </strong>

            <span>
              Payroll Records
            </span>

          </div>

        </article>


      </div>


      {/* =====================================================
          PAYROLL STATUS OVERVIEW
      ===================================================== */}

      <div className="report-summary-payroll">


        <div className="summary-payroll-heading">

          <div>

            <span>
              PAYROLL STATUS
            </span>

            <h3>
              Payroll Overview
            </h3>

          </div>

          <strong>
            {formatMoney(
              totalMonthlySalary
            )}
          </strong>

        </div>


        <div className="summary-payroll-stats">


          {/* =================================================
              TOTAL PAYROLLS
          ================================================= */}

          <div className="summary-payroll-stat">

            <span>
              Total Payrolls
            </span>

            <strong>
              {totalPayrolls}
            </strong>

          </div>


          {/* =================================================
              PAID
          ================================================= */}

          <div className="summary-payroll-stat">

            <span>
              Paid
            </span>

            <strong className="summary-value-paid">
              {paidPayrolls}
            </strong>

          </div>


          {/* =================================================
              GENERATED
          ================================================= */}

          <div className="summary-payroll-stat">

            <span>
              Generated
            </span>

            <strong className="summary-value-generated">
              {generatedPayrolls}
            </strong>

          </div>


          {/* =================================================
              MONTHLY SALARY
          ================================================= */}

          <div className="summary-payroll-stat">

            <span>
              Monthly Salary
            </span>

            <strong>
              {formatMoney(
                totalMonthlySalary
              )}
            </strong>

          </div>


        </div>

      </div>


    </section>

  );

}


export default ReportSummary;