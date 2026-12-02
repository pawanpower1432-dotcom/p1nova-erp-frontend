import React, { useEffect, useMemo, useState } from "react";
import "./Payroll.css";

import {
  getAllPayroll,
  generatePayroll,
  markPayrollAsPaid,
} from "../../services/payrollService";

import { getAllEmployees } from "../../services/employeeService";

import PayrollSummary from "./PayrollSummary";
import PayrollForm from "./PayrollForm";
import PayrollTable from "./PayrollTable";


function Payroll() {

  const [payroll, setPayroll] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    employeeId: "",
    payrollMonth: "",
    unpaidDays: 0,
  });


  // =========================================================
  // LOAD DATA
  // =========================================================


  const loadPayroll = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getAllPayroll();

      setPayroll(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load payroll error:",
        err
      );

      setError(
        err.message ||
        "Unable to load payroll"
      );

    } finally {

      setLoading(false);

    }

  };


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

    loadPayroll();
    loadEmployees();

  }, []);


  // =========================================================
  // FILTER
  // =========================================================

  const filteredPayroll = useMemo(() => {

    const searchValue =
      search
        .toLowerCase()
        .trim();

    return payroll.filter(
      (record) => {

        const matchesSearch =
          String(record.id)
            .toLowerCase()
            .includes(searchValue) ||

          String(record.employeeId)
            .toLowerCase()
            .includes(searchValue) ||

          String(record.employeeName)
            .toLowerCase()
            .includes(searchValue);

        const matchesStatus =
          statusFilter === "All" ||
          record.status === statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );

  }, [
    payroll,
    search,
    statusFilter,
  ]);


  // =========================================================
  // SUMMARY DATA
  // =========================================================

  const totalEmployees =
    payroll.length;

  const generatedPayroll =
    payroll.filter(
      (record) =>
        record.status === "GENERATED"
    ).length;

  const paidPayroll =
    payroll.filter(
      (record) =>
        record.status === "PAID"
    ).length;

  const totalPayroll =
    payroll.reduce(
      (total, record) =>
        total +
        Number(record.netSalary || 0),
      0
    );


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
  // FORM
  // =========================================================

  const handleFormChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setFormData(
      (current) => ({
        ...current,
        [name]: value,
      })
    );

  };


  // =========================================================
  // GENERATE PAYROLL
  // =========================================================

  const handleGeneratePayroll =
    async (event) => {

      event.preventDefault();

      try {

        setError("");

        await generatePayroll(
          formData
        );

        setFormData({
          employeeId: "",
          payrollMonth: "",
          unpaidDays: 0,
        });

        setShowForm(false);

        await loadPayroll();

      } catch (err) {

        console.error(
          "Generate payroll error:",
          err
        );

        setError(
          err.message ||
          "Unable to generate payroll"
        );

      }

    };


  // =========================================================
  // MARK AS PAID
  // =========================================================

  const handleMarkAsPaid =
    async (payrollId) => {

      try {

        setError("");

        await markPayrollAsPaid(
          payrollId
        );

        await loadPayroll();

      } catch (err) {

        console.error(
          "Mark payroll as paid error:",
          err
        );

        setError(
          err.message ||
          "Unable to mark payroll as paid"
        );

      }

    };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="payroll-page">

      {/* PAGE HEADER */}

      <div className="page-header">

        <div>

          <h1>
            Payroll Management
          </h1>

          <p>
            Manage employee salaries,
            payroll processing and
            payment records.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={() =>
            setShowForm(true)
          }
        >
          + Process Payroll
        </button>

      </div>


      {/* ERROR */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* SUMMARY */}

      <PayrollSummary
        totalEmployees={totalEmployees}
        totalPayroll={totalPayroll}
        generatedPayroll={generatedPayroll}
        paidPayroll={paidPayroll}
        formatCurrency={formatCurrency}
      />


      {/* FORM */}

      {showForm && (

        <PayrollForm
          employees={employees}
          formData={formData}
          handleFormChange={handleFormChange}
          handleGeneratePayroll={
            handleGeneratePayroll
          }
          setShowForm={setShowForm}
        />

      )}


      {/* TABLE */}

      <PayrollTable
        payroll={filteredPayroll}
        loading={loading}
        formatCurrency={formatCurrency}
        handleMarkAsPaid={
          handleMarkAsPaid
        }
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
      />

    </div>

  );

}


export default Payroll;