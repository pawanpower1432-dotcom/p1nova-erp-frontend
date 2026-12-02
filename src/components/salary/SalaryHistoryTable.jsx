import React from "react";

import "./SalaryHistoryTable.css";

function SalaryHistoryTable({
  salaryHistory,
  loading,
  onEdit,
}) {

  // =========================================================
  // CURRENCY
  // =========================================================

  const formatCurrency = (amount) => {

    return new Intl.NumberFormat(
      "en-IN",
      {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }
    ).format(amount);

  };


  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {

    return (
      <div className="salary-history-card">

        <div className="loading-state">
          Loading salary history...
        </div>

      </div>
    );

  }


  // =========================================================
  // TABLE
  // =========================================================

  return (

    <div className="salary-history-card">

      {/* =====================================================
          CARD HEADER
          ===================================================== */}

      <div className="card-header">

        <div>

          <h2>
            Salary Records
          </h2>

          <p>
            Employee salary history and
            effective salary periods.
          </p>

        </div>

      </div>


      {/* =====================================================
          TABLE
          ===================================================== */}

      <div className="table-wrapper">

        <table className="salary-history-table">

          <thead>

            <tr>

              <th>ID</th>

              <th>EMPLOYEE</th>

              <th>MONTHLY SALARY</th>

              <th>EFFECTIVE FROM</th>

              <th>EFFECTIVE TO</th>

              <th>ACTION</th>

            </tr>

          </thead>


          <tbody>

            {salaryHistory.map(
              (salary) => (

                <tr key={salary.id}>

                  {/* =========================================
                      ID
                      ========================================= */}

                  <td>

                    <strong className="salary-id">
                      {salary.id}
                    </strong>

                  </td>


                  {/* =========================================
                      EMPLOYEE
                      ========================================= */}

                  <td>

                    <div className="employee-cell">

                      <div className="employee-avatar">

                        {salary.employeeName
                          ?.charAt(0)
                          .toUpperCase()}

                      </div>


                      <div>

                        <strong>
                          {salary.employeeName}
                        </strong>

                        <small>
                          EMP-{salary.employeeId}
                        </small>

                      </div>

                    </div>

                  </td>


                  {/* =========================================
                      MONTHLY SALARY
                      ========================================= */}

                  <td>

                    <strong className="salary-amount">
                      {formatCurrency(
                        salary.monthlySalary
                      )}
                    </strong>

                  </td>


                  {/* =========================================
                      EFFECTIVE FROM
                      ========================================= */}

                  <td>
                    {salary.effectiveFrom || "—"}
                  </td>


                  {/* =========================================
                      EFFECTIVE TO
                      ========================================= */}

                  <td>

                    {salary.effectiveTo
                      || "Current"}

                  </td>


                  {/* =========================================
                      ACTION
                      ========================================= */}

                  <td>

                    <button
                      type="button"
                      className="edit-button"
                      onClick={() =>
                        onEdit(salary)
                      }
                    >
                      Edit
                    </button>

                  </td>

                </tr>

              )
            )}


            {/* =================================================
                EMPTY STATE
                ================================================= */}

            {salaryHistory.length === 0 && (

              <tr>

                <td
                  colSpan="6"
                  className="empty-state"
                >
                  No salary history records found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default SalaryHistoryTable;