import React from "react";

import "./PayrollForm.css";


function PayrollForm({
  employees,
  formData,
  handleFormChange,
  handleGeneratePayroll,
  setShowForm,
}) {

  return (

    <div className="payroll-form-card">

      {/* =====================================================
          FORM HEADER
          ===================================================== */}

      <div className="form-header">

        <div>

          <h2>
            Generate Payroll
          </h2>

          <p>
            Generate payroll for an employee
            and selected month.
          </p>

        </div>

        <button
          className="close-button"
          type="button"
          onClick={() =>
            setShowForm(false)
          }
        >
          ×
        </button>

      </div>


      {/* =====================================================
          FORM
          ===================================================== */}

      <form
        onSubmit={handleGeneratePayroll}
      >

        <div className="form-grid">

          {/* EMPLOYEE */}

          <div className="form-group">

            <label>
              Employee
            </label>

            <select
              name="employeeId"
              value={formData.employeeId}
              onChange={handleFormChange}
              required
            >

              <option value="">
                Select Employee
              </option>

              {employees.map(
                (employee) => (

                  <option
                    key={employee.id}
                    value={employee.id}
                  >
                    {employee.name} (
                    {employee.id}
                    )
                  </option>

                )
              )}

            </select>

          </div>


          {/* PAYROLL MONTH */}

          <div className="form-group">

            <label>
              Payroll Month
            </label>

            <input
              type="month"
              name="payrollMonth"
              value={formData.payrollMonth}
              onChange={handleFormChange}
              required
            />

          </div>


          {/* UNPAID DAYS */}

          <div className="form-group">

            <label>
              Unpaid Days
            </label>

            <input
              type="number"
              name="unpaidDays"
              min="0"
              value={formData.unpaidDays}
              onChange={handleFormChange}
            />

          </div>

        </div>


        {/* ===================================================
            FORM ACTIONS
            =================================================== */}

        <div className="form-actions">

          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              setShowForm(false)
            }
          >
            Cancel
          </button>


          <button
            type="submit"
            className="primary-button"
          >
            Generate Payroll
          </button>

        </div>

      </form>

    </div>

  );

}


export default PayrollForm;