import React from "react";

import "./ReportEmployee.css";


function ReportEmployee({
  data = [],
}) {


  /* =========================================================
     STATUS CLASS
  ========================================================= */

  const getStatusClass = (status) => {

    if (!status) {
      return "employee-status-default";
    }

    return (
      `employee-status-${String(
        status
      ).toLowerCase()}`
    );

  };


  /* =========================================================
     FORMAT SALARY
  ========================================================= */

  const formatSalary = (value) => {

    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "₹0.00";
    }

    const salary = Number(value);

    if (Number.isNaN(salary)) {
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
    ).format(salary);

  };


  /* =========================================================
     EMPTY STATE
  ========================================================= */

  if (
    !Array.isArray(data) ||
    data.length === 0
  ) {

    return (

      <section className="report-employee">

        <div className="report-employee-header">

          <div>

            <span className="report-employee-label">
              EMPLOYEE REPORT
            </span>

            <h3>
              Employee Details
            </h3>

          </div>

        </div>


        <div className="report-employee-empty">

          <div className="report-employee-empty-icon">
            👥
          </div>

          <h4>
            No employee records
          </h4>

          <p>
            There are no employee records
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

    <section className="report-employee">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="report-employee-header">

        <div>

          <span className="report-employee-label">
            EMPLOYEE REPORT
          </span>

          <h3>
            Employee Details
          </h3>

          <p>
            Complete employee information,
            department and employment status.
          </p>

        </div>


        <div className="report-employee-count">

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

      <div className="report-employee-table-wrapper">

        <table className="report-employee-table">

          <thead>

            <tr>

              <th>
                Employee
              </th>

              <th>
                Contact
              </th>

              <th>
                Department
              </th>

              <th>
                Designation
              </th>

              <th>
                Salary
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>


          <tbody>

            {data.map((employee) => (

              <tr
                key={employee.id}
              >

                {/* =========================================
                    EMPLOYEE
                ========================================= */}

                <td>

                  <div className="employee-info">

                    <strong>
                      {
                        employee.name ||
                        "Unnamed Employee"
                      }
                    </strong>

                    <small>
                      ID: {
                        employee.id ?? "-"
                      }
                    </small>

                  </div>

                </td>


                {/* =========================================
                    CONTACT
                ========================================= */}

                <td>

                  <div className="employee-contact">

                    <span>
                      {
                        employee.email ||
                        "-"
                      }
                    </span>

                    <small>
                      {
                        employee.phone ||
                        "-"
                      }
                    </small>

                  </div>

                </td>


                {/* =========================================
                    DEPARTMENT
                ========================================= */}

                <td>

                  <div className="employee-department">

                    <strong>
                      {
                        employee.departmentName ||
                        "-"
                      }
                    </strong>

                    {employee.departmentId && (

                      <small>
                        ID: {
                          employee.departmentId
                        }
                      </small>

                    )}

                  </div>

                </td>


                {/* =========================================
                    DESIGNATION
                ========================================= */}

                <td>

                  <span className="employee-designation">
                    {
                      employee.designation ||
                      "-"
                    }
                  </span>

                </td>


                {/* =========================================
                    SALARY
                ========================================= */}

                <td>

                  <span className="employee-salary">
                    {
                      formatSalary(
                        employee.salary
                      )
                    }
                  </span>

                </td>


                {/* =========================================
                    STATUS
                ========================================= */}

                <td>

                  <span
                    className={`employee-status ${getStatusClass(
                      employee.status
                    )}`}
                  >
                    {
                      employee.status ||
                      "UNKNOWN"
                    }
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <div className="report-employee-footer">

        Showing{" "}

        <strong>
          {data.length}
        </strong>{" "}

        employee record
        {data.length !== 1
          ? "s"
          : ""}

      </div>


    </section>

  );

}


export default ReportEmployee;