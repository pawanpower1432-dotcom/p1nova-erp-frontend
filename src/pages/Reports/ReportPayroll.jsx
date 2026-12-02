import React from "react";

import "./ReportPayroll.css";


function ReportPayroll({
  data = [],
}) {


  /* =========================================================
     FORMAT DATE
  ========================================================= */

  const formatDate = (value) => {

    if (!value) {
      return "-";
    }

    try {

      return new Intl.DateTimeFormat(
        "en-IN",
        {
          month: "short",
          year: "numeric",
        }
      ).format(
        new Date(value)
      );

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
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (status) => {

    if (!status) {
      return "payroll-status-default";
    }

    return (
      `payroll-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (
    !Array.isArray(data) ||
    data.length === 0
  ) {

    return (

      <section className="report-payroll">

        <div className="report-payroll-header">

          <div>

            <span className="report-payroll-label">
              PAYROLL REPORT
            </span>

            <h3>
              Payroll Details
            </h3>

          </div>

        </div>


        <div className="report-payroll-empty">

          <div className="report-payroll-empty-icon">
            ₹
          </div>

          <h4>
            No payroll records
          </h4>

          <p>
            There are no payroll records
            available to display.
          </p>

        </div>

      </section>

    );

  }


  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <section className="report-payroll">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="report-payroll-header">

        <div>

          <span className="report-payroll-label">
            PAYROLL REPORT
          </span>

          <h3>
            Payroll Details
          </h3>

          <p>
            Complete salary, attendance,
            deductions and payroll information.
          </p>

        </div>


        <div className="report-payroll-count">

          <strong>
            {data.length}
          </strong>

          <span>
            Records
          </span>

        </div>

      </div>


      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="report-payroll-table-wrapper">

        <table className="report-payroll-table">

          <thead>

            <tr>

              <th>
                Employee
              </th>

              <th>
                Payroll Month
              </th>

              <th>
                Monthly Salary
              </th>

              <th>
                Working Days
              </th>

              <th>
                Paid Days
              </th>

              <th>
                Unpaid Days
              </th>

              <th>
                Per Day Salary
              </th>

              <th>
                Deductions
              </th>

              <th>
                Net Salary
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>


          <tbody>

            {data.map(
              (payroll) => (

                <tr
                  key={
                    payroll.id
                  }
                >

                  <td>

                    <div className="payroll-employee">

                      <strong>
                        {
                          payroll.employeeName ||
                          "Unknown Employee"
                        }
                      </strong>

                      {payroll.employeeId && (

                        <small>
                          ID: {
                            payroll.employeeId
                          }
                        </small>

                      )}

                    </div>

                  </td>


                  <td>

                    <span className="payroll-month">

                      {
                        formatDate(
                          payroll.payrollMonth
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-money">

                      {
                        formatMoney(
                          payroll.monthlySalary
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-days">

                      {
                        payroll.workingDays ??
                        "-"
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-days payroll-paid-days">

                      {
                        payroll.paidDays ??
                        "-"
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-days payroll-unpaid-days">

                      {
                        payroll.unpaidDays ??
                        "-"
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-money">

                      {
                        formatMoney(
                          payroll.perDaySalary
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-deduction">

                      {
                        formatMoney(
                          payroll.deductions
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span className="payroll-net-salary">

                      {
                        formatMoney(
                          payroll.netSalary
                        )
                      }

                    </span>

                  </td>


                  <td>

                    <span
                      className={`payroll-status ${getStatusClass(
                        payroll.status
                      )}`}
                    >

                      {
                        formatEnum(
                          payroll.status
                        )
                      }

                    </span>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="report-payroll-footer">

        Showing{" "}

        <strong>
          {data.length}
        </strong>{" "}

        payroll record
        {data.length !== 1
          ? "s"
          : ""}

      </div>


    </section>

  );

}


export default ReportPayroll;