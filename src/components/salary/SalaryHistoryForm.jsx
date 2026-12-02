import React, { useEffect, useState } from "react";

import "./SalaryHistoryForm.css";


function SalaryHistoryForm({
  employees,
  editingSalary,
  onSave,
  onCancel,
}) {

  const [formData, setFormData] = useState({
    employeeId: "",
    monthlySalary: "",
    effectiveFrom: "",
  });


  // =========================================================
  // LOAD EDIT DATA
  // =========================================================

  useEffect(() => {

    if (editingSalary) {

      setFormData({
        employeeId:
          editingSalary.employeeId || "",

        monthlySalary:
          editingSalary.monthlySalary || "",

        effectiveFrom:
          editingSalary.effectiveFrom || "",
      });

    } else {

      setFormData({
        employeeId: "",
        monthlySalary: "",
        effectiveFrom: "",
      });

    }

  }, [editingSalary]);


  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

  };


  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (event) => {

    event.preventDefault();

    onSave({
      employeeId: Number(
        formData.employeeId
      ),

      monthlySalary: Number(
        formData.monthlySalary
      ),

      effectiveFrom:
        formData.effectiveFrom,
    });

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="salary-form-card">

      {/* =====================================================
          FORM HEADER
          ===================================================== */}

      <div className="form-header">

        <div>

          <h2>
            {editingSalary
              ? "Update Salary"
              : "Add Salary"}
          </h2>

          <p>
            {editingSalary
              ? "Update the employee salary record."
              : "Create a new employee salary record."}
          </p>

        </div>


        <button
          type="button"
          className="close-button"
          onClick={onCancel}
        >
          ×
        </button>

      </div>


      {/* =====================================================
          FORM
          ===================================================== */}

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          {/* =================================================
              EMPLOYEE
              ================================================= */}

          <div className="form-group">

            <label>
              Employee
            </label>

            <select
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
              disabled={Boolean(editingSalary)}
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


          {/* =================================================
              MONTHLY SALARY
              ================================================= */}

          <div className="form-group">

            <label>
              Monthly Salary
            </label>

            <input
              type="number"
              name="monthlySalary"
              min="0.01"
              step="0.01"
              placeholder="Enter monthly salary"
              value={formData.monthlySalary}
              onChange={handleChange}
              required
            />

          </div>


          {/* =================================================
              EFFECTIVE FROM
              ================================================= */}

          <div className="form-group">

            <label>
              Effective From
            </label>

            <input
              type="date"
              name="effectiveFrom"
              value={formData.effectiveFrom}
              onChange={handleChange}
              required
              disabled={Boolean(editingSalary)}
            />

          </div>

        </div>


        {/* ===================================================
            ACTIONS
            =================================================== */}

        <div className="form-actions">

          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
          >
            Cancel
          </button>


          <button
            type="submit"
            className="primary-button"
          >
            {editingSalary
              ? "Update Salary"
              : "Save Salary"}
          </button>

        </div>

      </form>

    </div>

  );

}

export default SalaryHistoryForm;