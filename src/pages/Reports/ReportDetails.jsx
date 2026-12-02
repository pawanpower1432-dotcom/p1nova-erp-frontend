import React, {
  useEffect,
  useMemo,
} from "react";

import "./ReportDetails.css";


function ReportDetails({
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
          "Complete employee information, department and employment status.",
        icon: "👥",
      },

      attendance: {
        label: "ATTENDANCE REPORT",
        title: "Attendance Details",
        description:
          "Complete attendance records with check-in and check-out details.",
        icon: "✓",
      },

      leaves: {
        label: "LEAVE REPORT",
        title: "Leave Details",
        description:
          "Complete leave applications, dates and approval status.",
        icon: "📅",
      },

      payroll: {
        label: "PAYROLL REPORT",
        title: "Payroll Details",
        description:
          "Complete salary, attendance, deductions and payroll information.",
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

  const formatWorkingHours = (value) => {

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
      return "details-status-default";
    }

    return (
      `details-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     EMPLOYEE TABLE
  ========================================================= */

  const renderEmployeeTable = () => (

    <table className="report-details-table
    report-details-table-employees">

      <thead>
        <tr>
          <th>Employee</th>
          <th>Contact</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Salary</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>

        {records.map((employee) => (

          <tr key={employee.id}>

            <td>
              <div className="details-primary-cell">

                <strong>
                  {employee.name ||
                    "Unnamed Employee"}
                </strong>

                <small>
                  ID: {employee.id ?? "-"}
                </small>

              </div>
            </td>

            <td>
              <div className="details-contact-cell">

                <span>
                  {employee.email || "-"}
                </span>

                <small>
                  {employee.phone || "-"}
                </small>

              </div>
            </td>

            <td>
              <div className="details-primary-cell">

                <strong>
                  {employee.departmentName || "-"}
                </strong>

                {employee.departmentId && (
                  <small>
                    ID: {employee.departmentId}
                  </small>
                )}

              </div>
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
                className={`details-status ${getStatusClass(
                  employee.status
                )}`}
              >
                {formatEnum(
                  employee.status
                )}
              </span>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );


  /* =========================================================
     ATTENDANCE TABLE
  ========================================================= */

  const renderAttendanceTable = () => (

    <table className="report-details-table
    report-details-table-attendance">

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

        {records.map((attendance) => (

          <tr key={attendance.id}>

            <td>
              <div className="details-primary-cell">

                <strong>
                  {attendance.employeeName ||
                    "Unknown Employee"}
                </strong>

                <small>
                  ID: {attendance.employeeId ?? "-"}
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
                className={`details-status ${getStatusClass(
                  attendance.status
                )}`}
              >
                {formatEnum(
                  attendance.status
                )}
              </span>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );


  /* =========================================================
     LEAVE TABLE
  ========================================================= */

  const renderLeaveTable = () => (

    <table className="report-details-table
    report-details-table-leaves">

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

        {records.map((leave) => (

          <tr key={leave.id}>

            <td>
              <div className="details-primary-cell">

                <strong>
                  {leave.employeeName ||
                    "Unknown Employee"}
                </strong>

                <small>
                  ID: {leave.employeeId ?? "-"}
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
                className="details-reason"
                title={
                  leave.reason || "-"
                }
              >
                {leave.reason || "-"}
              </span>

            </td>

            <td>
              <span
                className={`details-status ${getStatusClass(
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

        ))}

      </tbody>

    </table>

  );


  /* =========================================================
     PAYROLL TABLE
  ========================================================= */

  const renderPayrollTable = () => (

    <table className="report-details-table
    report-details-table-payroll">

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

        {records.map((payroll) => (

          <tr key={payroll.id}>

            <td>
              <div className="details-primary-cell">

                <strong>
                  {payroll.employeeName ||
                    "Unknown Employee"}
                </strong>

                <small>
                  ID: {payroll.employeeId ?? "-"}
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

            <td className="details-paid-value">
              {payroll.paidDays ?? "-"}
            </td>

            <td className="details-unpaid-value">
              {payroll.unpaidDays ?? "-"}
            </td>

            <td>
              {formatMoney(
                payroll.perDaySalary
              )}
            </td>

            <td className="details-deduction-value">
              {formatMoney(
                payroll.deductions
              )}
            </td>

            <td className="details-net-value">
              {formatMoney(
                payroll.netSalary
              )}
            </td>

            <td>
              <span
                className={`details-status ${getStatusClass(
                  payroll.status
                )}`}
              >
                {formatEnum(
                  payroll.status
                )}
              </span>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );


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

  const renderEmptyState = () => (

    <div className="report-details-empty">

      <div className="report-details-empty-icon">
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


  /* =========================================================
     MAIN RENDER
  ========================================================= */

  return (

    <div
      className="report-details-overlay"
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
        className="report-details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-details-title"
      >

        {/* ===================================================
            HEADER
        =================================================== */}

        <header className="report-details-header">

          <div className="report-details-title-area">

            <div className="report-details-icon">
              {reportConfig.icon}
            </div>

            <div>

              <span className="report-details-label">
                {reportConfig.label}
              </span>

              <h2 id="report-details-title">
                {reportConfig.title}
              </h2>

              <p>
                {reportConfig.description}
              </p>

            </div>

          </div>


          <div className="report-details-count">

            <strong>
              {records.length}
            </strong>

            <span>
              Records
            </span>

          </div>


          <button
            type="button"
            className="report-details-close"
            onClick={onClose}
            aria-label="Close report"
          >
            ×
          </button>

        </header>


        {/* ===================================================
            CONTENT
        =================================================== */}

        <div className="report-details-content">

          {records.length === 0
            ? renderEmptyState()
            : renderTable()}

        </div>


        {/* ===================================================
            FOOTER
        =================================================== */}

        <footer className="report-details-footer">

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
            className="report-details-done"
            onClick={onClose}
          >
            Close
          </button>

        </footer>

      </section>

    </div>

  );

}


export default ReportDetails;