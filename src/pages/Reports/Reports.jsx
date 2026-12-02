import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import ReportHeader from "./ReportHeader";
import ReportSummary from "./ReportSummary";
import ReportDownload from "./ReportDownload";
import ReportDetails from "./ReportDetails";

import {
  getReport,
  getEmployeeReport,
  getAttendanceReport,
  getLeaveReport,
  getPayrollReport,
} from "../../services/reportService";

import "./Reports.css";


function Reports() {


  /* =========================================================
     STATE
  ========================================================= */

  const [report, setReport] =
    useState(null);

  const [employees, setEmployees] =
    useState([]);

  const [attendance, setAttendance] =
    useState([]);

  const [leaves, setLeaves] =
    useState([]);

  const [payroll, setPayroll] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [activeReport, setActiveReport] =
    useState(null);


  /* =========================================================
     LOAD REPORT DATA
  ========================================================= */

  const loadReports =
    useCallback(async () => {

      try {

        setLoading(true);
        setError("");

        const [
          summaryData,
          employeesData,
          attendanceData,
          leavesData,
          payrollData,
        ] = await Promise.all([

          getReport(),

          getEmployeeReport(),

          getAttendanceReport(),

          getLeaveReport(),

          getPayrollReport(),

        ]);


        setReport(
          summaryData
        );


        setEmployees(
          Array.isArray(employeesData)
            ? employeesData
            : []
        );


        setAttendance(
          Array.isArray(attendanceData)
            ? attendanceData
            : []
        );


        setLeaves(
          Array.isArray(leavesData)
            ? leavesData
            : []
        );


        setPayroll(
          Array.isArray(payrollData)
            ? payrollData
            : []
        );


      } catch (err) {

        console.error(
          "Reports load error:",
          err
        );

        setError(
          err?.message ||
          "Unable to load reports."
        );


      } finally {

        setLoading(false);

      }

    }, []);


  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {

    loadReports();

  }, [loadReports]);


  /* =========================================================
     VIEW REPORT
  ========================================================= */

  const handleViewReport =
    useCallback(
      (reportType) => {

        setActiveReport(
          reportType
        );

      },
      []
    );


  /* =========================================================
     CLOSE REPORT DETAILS
  ========================================================= */

  const handleCloseReport =
    useCallback(() => {

      setActiveReport(null);

    }, []);


  /* =========================================================
     GET ACTIVE REPORT DATA
  ========================================================= */

  const getActiveReportData = () => {

    switch (activeReport) {

      case "employees":
        return employees;

      case "attendance":
        return attendance;

      case "leaves":
        return leaves;

      case "payroll":
        return payroll;

      default:
        return [];

    }

  };


  /* =========================================================
     REPORT DEFINITIONS
  ========================================================= */

  const reportRows = [

    {
      type: "employees",

      icon: "👥",

      className:
        "reports-report-icon-employees",

      label:
        "EMPLOYEE REPORT",

      title:
        "Employee Details",

      description:
        "Employee information, department, designation and employment status.",

      records:
        employees.length,

    },


    {
      type: "attendance",

      icon: "✓",

      className:
        "reports-report-icon-attendance",

      label:
        "ATTENDANCE REPORT",

      title:
        "Attendance Details",

      description:
        "Attendance dates, check-in, check-out and working hours.",

      records:
        attendance.length,

    },


    {
      type: "leaves",

      icon: "📅",

      className:
        "reports-report-icon-leave",

      label:
        "LEAVE REPORT",

      title:
        "Leave Details",

      description:
        "Leave type, dates, reason, application and approval status.",

      records:
        leaves.length,

    },


    {
      type: "payroll",

      icon: "₹",

      className:
        "reports-report-icon-payroll",

      label:
        "PAYROLL REPORT",

      title:
        "Payroll Details",

      description:
        "Salary, working days, deductions, net salary and payroll status.",

      records:
        payroll.length,

    },

  ];


  /* =========================================================
     LOADING STATE
  ========================================================= */

  if (loading) {

    return (

      <main className="reports-page">

        <div className="reports-loading">

          <div
            className="reports-loading-spinner"
          />

          <p>
            Loading reports...
          </p>

        </div>

      </main>

    );

  }


  /* =========================================================
     ERROR STATE
  ========================================================= */

  if (error) {

    return (

      <main className="reports-page">

        <div className="reports-container">

          <ReportHeader report={report} />


          <section className="reports-error">

            <div className="reports-error-icon">
              !
            </div>


            <h2>
              Reports unavailable
            </h2>


            <p>
              {error}
            </p>


            <button
              type="button"
              className="reports-retry-button"
              onClick={loadReports}
            >
              Try Again
            </button>

          </section>

        </div>

      </main>

    );

  }


  /* =========================================================
     MAIN REPORTS PAGE
  ========================================================= */

  return (

    <main className="reports-page">

      <div className="reports-container">


        {/* ===================================================
            REPORT HEADER
        =================================================== */}

        <ReportHeader />


        {/* ===================================================
            ORGANIZATION SUMMARY
        =================================================== */}

        <ReportSummary
          report={report}
        />


        {/* ===================================================
            DETAILED REPORTS
        =================================================== */}

        <section className="reports-details-section">


          {/* =================================================
              SECTION HEADING
          ================================================= */}

          <div className="reports-section-heading">

            <span className="reports-section-label">
              DETAILED REPORTS
            </span>


            <h2>
              Organization Reports
            </h2>


            <p>
              View detailed employee, attendance,
              leave and payroll information.
            </p>

          </div>


          {/* =================================================
              REPORT TABLE
          ================================================= */}

          <div className="reports-table-container">

            <div className="reports-table-wrapper">

              <table className="reports-table">

                <thead>

                  <tr>

                    <th>
                      Report
                    </th>

                    <th>
                      Description
                    </th>

                    <th>
                      Records
                    </th>

                    <th>
                      Actions
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {reportRows.map(
                    (reportItem) => (

                      <tr
                        key={
                          reportItem.type
                        }
                      >


                        {/* =================================
                            REPORT
                        ================================= */}

                        <td>

                          <div className="reports-report-info">

                            <div
                              className={`reports-report-icon ${reportItem.className}`}
                            >
                              {reportItem.icon}
                            </div>


                            <div className="reports-report-name">

                              <span>
                                {reportItem.label}
                              </span>

                              <strong>
                                {reportItem.title}
                              </strong>

                            </div>

                          </div>

                        </td>


                        {/* =================================
                            DESCRIPTION
                        ================================= */}

                        <td>

                          <p className="reports-report-description">
                            {reportItem.description}
                          </p>

                        </td>


                        {/* =================================
                            RECORDS
                        ================================= */}

                        <td>

                          <div className="reports-record-count">

                            <strong>
                              {reportItem.records}
                            </strong>

                            <span>
                              {reportItem.records === 1
                                ? "Record"
                                : "Records"}
                            </span>

                          </div>

                        </td>


                        {/* =================================
                            ACTIONS
                        ================================= */}

                        <td>

                          <div className="reports-report-actions">

                            <button
                              type="button"
                              className="reports-view-button"
                              onClick={() =>
                                handleViewReport(
                                  reportItem.type
                                )
                              }
                            >
                              View
                            </button>


                            <ReportDownload
                              reportType={
                                reportItem.type
                              }
                            />

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </section>


        {/* ===================================================
            REPORT DETAILS
        =================================================== */}

        {activeReport && (

          <ReportDetails

            reportType={
              activeReport
            }

            data={
              getActiveReportData()
            }

            onClose={
              handleCloseReport
            }

          />

        )}


      </div>

    </main>

  );

}


export default Reports;