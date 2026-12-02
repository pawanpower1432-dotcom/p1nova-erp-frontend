import React, { useEffect, useState } from "react";
import "./SalaryHistory.css";

import {
  getAllSalaryHistory,
  createSalary,
  updateSalary,
} from "../../services/salaryHistoryService";

import { getAllEmployees } from "../../services/employeeService";

import SalaryHistoryForm from "./SalaryHistoryForm";
import SalaryHistoryTable from "./SalaryHistoryTable";


function SalaryHistory() {

  const [salaryHistory, setSalaryHistory] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [editingSalary, setEditingSalary] = useState(null);


  // =========================================================
  // INITIAL LOAD
  // =========================================================




  // =========================================================
  // LOAD SALARY HISTORY
  // =========================================================

  const loadSalaryHistory = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getAllSalaryHistory();

      setSalaryHistory(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load salary history error:",
        err
      );

      setError(
        err.message ||
        "Unable to load salary history"
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // LOAD EMPLOYEES
  // =========================================================

  const loadEmployees = async () => {

    try {

      const data =
        await getAllEmployees();

      setEmployees(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load employees error:",
        err
      );

    }

  };

  useEffect(() => {

    loadSalaryHistory();
    loadEmployees();

  }, []);


  // =========================================================
  // OPEN CREATE FORM
  // =========================================================

  const handleAddSalary = () => {

    setEditingSalary(null);
    setError("");
    setShowForm(true);

  };


  // =========================================================
  // OPEN EDIT FORM
  // =========================================================

  const handleEditSalary = (salary) => {

    setEditingSalary(salary);
    setError("");
    setShowForm(true);

  };


  // =========================================================
  // CLOSE FORM
  // =========================================================

  const handleCloseForm = () => {

    setShowForm(false);
    setEditingSalary(null);

  };


  // =========================================================
  // CREATE / UPDATE SALARY
  // =========================================================

  const handleSaveSalary = async (salaryData) => {

    try {

      setError("");

      if (editingSalary) {

        await updateSalary(
          editingSalary.id,
          salaryData
        );

      } else {

        await createSalary(
          salaryData
        );

      }

      handleCloseForm();

      await loadSalaryHistory();

    } catch (err) {

      console.error(
        "Save salary error:",
        err
      );

      setError(
        err.message ||
        "Unable to save salary"
      );

    }

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="salary-history-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <div>

          <h1>
            Salary History
          </h1>

          <p>
            Manage employee salary records
            and effective salary periods.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={handleAddSalary}
        >
          + Add Salary
        </button>

      </div>


      {/* =====================================================
          ERROR
          ===================================================== */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* =====================================================
          FORM
          ===================================================== */}

      {showForm && (

        <SalaryHistoryForm
          employees={employees}
          editingSalary={editingSalary}
          onSave={handleSaveSalary}
          onCancel={handleCloseForm}
        />

      )}


      {/* =====================================================
          SALARY HISTORY TABLE
          ===================================================== */}

      <SalaryHistoryTable
        salaryHistory={salaryHistory}
        loading={loading}
        onEdit={handleEditSalary}
      />

    </div>

  );

}

export default SalaryHistory;