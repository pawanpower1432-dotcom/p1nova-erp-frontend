import React, {
  useEffect,
  useMemo,
} from "react";

import "./ReportViewer.css";


function ReportViewer({
  reportType,
  data = [],
  onClose,
}) {


  /* =========================================================
     REPORT CONFIGURATION
  ========================================================= */

  const reportConfig = useMemo(() => {

    const configs = {

      employees: {
        label: "EMPLOYEE REPORT",
        title: "Employee Details",
        description:
          "Detailed employee information, department, designation and employment status.",
        icon: "👥",
      },

      attendance: {
        label: "ATTENDANCE REPORT",
        title: "Attendance Details",
        description:
          "Detailed attendance records with dates, check-in, check-out and working hours.",
        icon: "✓",
      },

      leaves: {
        label: "LEAVE REPORT",
        title: "Leave Details",
        description:
          "Detailed leave applications, dates, reasons and approval status.",
        icon: "📅",
      },

      payroll: {
        label: "PAYROLL REPORT",
        title: "Payroll Details",
        description:
          "Detailed payroll information including salary, deductions and net salary.",
        icon: "₹",
      },

    };

    return (
      configs[reportType] || {
        label: "REPORT",
        title: "Report Details",
        description:
          "Detailed report information.",
        icon: "▦",
      }
    );

  }, [reportType]);


  /* =========================================================
     CLOSE ON ESCAPE
  ========================================================= */

  useEffect(() => {

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {
        onClose?.();
      }

    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [onClose]);


  /* =========================================================
     PREVENT BODY SCROLL
  ========================================================= */

  useEffect(() => {

    const originalOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow =
        originalOverflow;

    };

  }, []);


  /* =========================================================
     SAFE DATA
  ========================================================= */

  const records =
    Array.isArray(data)
      ? data
      : [];


  /* =========================================================
     FORMAT ENUM
  ========================================================= */

  const formatEnum = (value) => {

    if (!value) {
      return "-";
    }

    return String(value)
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      );

  };


  /* =========================================================
     FORMAT DATE
  ========================================================= */

  const formatDate = (value) => {

    if (!value) {
      return "-";
    }

    try {

      const date =
        new Date(value);

      if (
        Number.isNaN(
          date.getTime()
        )
      ) {
        return "-";
      }

      return new Intl.DateTimeFormat(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      ).format(date);

    } catch {

      return "-";

    }

  };


  /* =========================================================
     FORMAT DATE TIME
  ========================================================= */

  const formatDateTime = (value) => {

    if (!value) {
      return "-";
    }

    try {

      const date =
        new Date(value);

      if (
        Number.isNaN(
          date.getTime()
        )
      ) {
        return "-";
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

    } catch {

      return "-";

    }

  };


  /* =========================================================
     FORMAT MONEY
  ========================================================= */

  const formatMoney = (value) => {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "₹0.00";
    }

    const amount =
      Number(value);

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
     FORMAT WORKING HOURS
  ========================================================= */

  const formatWorkingHours = (
    value
  ) => {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "-";
    }

    const hours =
      Number(value);

    if (Number.isNaN(hours)) {
      return "-";
    }

    return `${hours.toFixed(2)} hrs`;

  };


  /* =========================================================
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (status) => {

    if (!status) {
      return "viewer-status-default";
    }

    return (
      `viewer-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     RENDER EMPLOYEE TABLE
  ========================================================= */

  const renderEmployeeTable = () => {

    return (

      <table className="report-viewer-table
      report-viewer-table-employees">

        <thead>

          <tr>

            <th>Employee</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Status</th>

          </tr>

        </thead>


        <tbody>

          {records.map(
            (employee) => (

              <tr key={employee.id}>

                <td>

                  <div className="viewer-primary-cell">

                    <strong>
                      {
                        employee.name ||
                        "Unnamed Employee"
                      }
                    </strong>

                    <small>
                      ID: {employee.id ?? "-"}
                    </small>

                  </div>

                </td>


                <td>
                  {employee.email || "-"}
                </td>


                <td>
                  {employee.phone || "-"}
                </td>


                <td>
                  {employee.departmentName || "-"}
                </td>


                <td>
                  {employee.designation || "-"}
                </td>


                <td>
                  {formatMoney(
                    employee.salary
                  )}
                </td>


                <td>

                  <span
                    className={`viewer-status ${getStatusClass(
                      employee.status
                    )}`}
                  >
                    {formatEnum(
                      employee.status
                    )}
                  </span>

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    );

  };


  /* =========================================================
     RENDER ATTENDANCE TABLE
  ========================================================= */

  const renderAttendanceTable = () => {

    return (

      <table className="report-viewer-table
      report-viewer-table-attendance">

        <thead>

          <tr>

            <th>Employee</th>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Working Hours</th>
            <th>Status</th>

          </tr>

        </thead>


        <tbody>

          {records.map(
            (attendance) => (

              <tr key={attendance.id}>

                <td>

                  <div className="viewer-primary-cell">

                    <strong>
                      {
                        attendance.employeeName ||
                        "Unknown Employee"
                      }
                    </strong>

                    <small>
                      ID: {
                        attendance.employeeId ??
                        "-"
                      }
                    </small>

                  </div>

                </td>


                <td>
                  {formatDate(
                    attendance.attendanceDate
                  )}
                </td>


                <td>
                  {formatDateTime(
                    attendance.checkIn
                  )}
                </td>


                <td>
                  {formatDateTime(
                    attendance.checkOut
                  )}
                </td>


                <td>
                  {formatWorkingHours(
                    attendance.workingHours
                  )}
                </td>


                <td>

                  <span
                    className={`viewer-status ${getStatusClass(
                      attendance.status
                    )}`}
                  >
                    {formatEnum(
                      attendance.status
                    )}
                  </span>

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    );

  };


  /* =========================================================
     RENDER LEAVE TABLE
  ========================================================= */

  const renderLeaveTable = () => {

    return (

      <table className="report-viewer-table
      report-viewer-table-leaves">

        <thead>

          <tr>

            <th>Employee</th>
            <th>Leave Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Applied At</th>

          </tr>

        </thead>


        <tbody>

          {records.map(
            (leave) => (

              <tr key={leave.id}>

                <td>

                  <div className="viewer-primary-cell">

                    <strong>
                      {
                        leave.employeeName ||
                        "Unknown Employee"
                      }
                    </strong>

                    <small>
                      ID: {
                        leave.employeeId ??
                        "-"
                      }
                    </small>

                  </div>

                </td>


                <td>
                  {formatEnum(
                    leave.leaveType
                  )}
                </td>


                <td>
                  {formatDate(
                    leave.startDate
                  )}
                </td>


                <td>
                  {formatDate(
                    leave.endDate
                  )}
                </td>


                <td>

                  <span
                    className="viewer-reason"
                    title={
                      leave.reason ||
                      "-"
                    }
                  >
                    {
                      leave.reason ||
                      "-"
                    }
                  </span>

                </td>


                <td>

                  <span
                    className={`viewer-status ${getStatusClass(
                      leave.status
                    )}`}
                  >
                    {formatEnum(
                      leave.status
                    )}
                  </span>

                </td>


                <td>
                  {formatDateTime(
                    leave.appliedAt
                  )}
                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    );

  };


  /* =========================================================
     RENDER PAYROLL TABLE
  ========================================================= */

  const renderPayrollTable = () => {

    return (

      <table className="report-viewer-table
      report-viewer-table-payroll">

        <thead>

          <tr>

            <th>Employee</th>
            <th>Payroll Month</th>
            <th>Monthly Salary</th>
            <th>Working Days</th>
            <th>Paid Days</th>
            <th>Unpaid Days</th>
            <th>Per Day Salary</th>
            <th>Deductions</th>
            <th>Net Salary</th>
            <th>Status</th>

          </tr>

        </thead>


        <tbody>

          {records.map(
            (payroll) => (

              <tr key={payroll.id}>

                <td>

                  <div className="viewer-primary-cell">

                    <strong>
                      {
                        payroll.employeeName ||
                        "Unknown Employee"
                      }
                    </strong>

                    <small>
                      ID: {
                        payroll.employeeId ??
                        "-"
                      }
                    </small>

                  </div>

                </td>


                <td>
                  {formatDate(
                    payroll.payrollMonth
                  )}
                </td>


                <td>
                  {formatMoney(
                    payroll.monthlySalary
                  )}
                </td>


                <td>
                  {payroll.workingDays ?? "-"}
                </td>


                <td className="viewer-paid-value">
                  {payroll.paidDays ?? "-"}
                </td>


                <td className="viewer-unpaid-value">
                  {payroll.unpaidDays ?? "-"}
                </td>


                <td>
                  {formatMoney(
                    payroll.perDaySalary
                  )}
                </td>


                <td className="viewer-deduction-value">
                  {formatMoney(
                    payroll.deductions
                  )}
                </td>


                <td className="viewer-net-value">
                  {formatMoney(
                    payroll.netSalary
                  )}
                </td>


                <td>

                  <span
                    className={`viewer-status ${getStatusClass(
                      payroll.status
                    )}`}
                  >
                    {formatEnum(
                      payroll.status
                    )}
                  </span>

                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    );

  };


  /* =========================================================
     SELECT TABLE
  ========================================================= */

  const renderTable = () => {

    switch (reportType) {

      case "employees":
        return renderEmployeeTable();

      case "attendance":
        return renderAttendanceTable();

      case "leaves":
        return renderLeaveTable();

      case "payroll":
        return renderPayrollTable();

      default:
        return null;

    }

  };


  /* =========================================================
     EMPTY STATE
  ========================================================= */

  const renderEmptyState = () => {

    return (

      <div className="report-viewer-empty">

        <div className="report-viewer-empty-icon">
          {reportConfig.icon}
        </div>

        <h3>
          No records available
        </h3>

        <p>
          There are no records available
          for this report.
        </p>

      </div>

    );

  };


  /* =========================================================
     MAIN RENDER
  ========================================================= */

  return (

    <div
      className="report-viewer-overlay"
      onMouseDown={(event) => {

        if (
          event.target ===
          event.currentTarget
        ) {
          onClose?.();
        }

      }}
    >

      <section
        className={`report-viewer
          report-viewer-${reportType}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-viewer-title"
      >


        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="report-viewer-header">

          <div className="report-viewer-title-area">

            <div className="report-viewer-icon">
              {reportConfig.icon}
            </div>


            <div>

              <span className="report-viewer-label">
                {reportConfig.label}
              </span>

              <h2 id="report-viewer-title">
                {reportConfig.title}
              </h2>

              <p>
                {reportConfig.description}
              </p>

            </div>

          </div>


          <button
            type="button"
            className="report-viewer-close"
            onClick={onClose}
            aria-label="Close report"
          >
            ×
          </button>

        </header>


        {/* ===================================================
            TOOLBAR
        =================================================== */}

        <div className="report-viewer-toolbar">

          <div className="report-viewer-record-info">

            <strong>
              {records.length}
            </strong>

            <span>
              {records.length === 1
                ? "Record"
                : "Records"}
            </span>

          </div>


          <div className="report-viewer-toolbar-text">
            Detailed report data
          </div>

        </div>


        {/* ===================================================
            CONTENT
        =================================================== */}

        <div className="report-viewer-content">

          {records.length === 0
            ? renderEmptyState()
            : renderTable()}

        </div>


        {/* ===================================================
            FOOTER
        =================================================== */}

        <footer className="report-viewer-footer">

          <span>
            Showing{" "}
            <strong>
              {records.length}
            </strong>{" "}
            {records.length === 1
              ? "record"
              : "records"}
          </span>


          <button
            type="button"
            className="report-viewer-done"
            onClick={onClose}
          >
            Close
          </button>

        </footer>


      </section>

    </div>

  );

}


export default ReportViewer;