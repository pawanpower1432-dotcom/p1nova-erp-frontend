import React, { useCallback, useEffect, useState } from "react";
import "./Employee.css";

import {
  getAllEmployees,
  createEmployee,
  updateEmployee,
  updateEmployeeStatus,
} from "../../services/employeeService";

import EmployeeTiles from "./EmployeeTiles";
import EmployeeTable from "./EmployeeTable";
import EmployeeForm from "./EmployeeForm";
import StatusModal from "./StatusModal";

function Employee() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [statusEmployee, setStatusEmployee] = useState(null);
  const [statusAction, setStatusAction] = useState("");

  const role = (
    localStorage.getItem("role") || ""
  )
    .toUpperCase()
    .replace(/^ROLE_/, "")
    .trim();

  const canManageEmployees =
    role === "CEO" ||
    role === "MANAGER" ||
    role === "HR";

  const canChangeStatus =
    role === "CEO" ||
    role === "HR";

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllEmployees();

      setEmployees(
        Array.isArray(data) ? data : []
      );
    } catch (err) {
      console.error(
        "Load employees error:",
        err
      );

      setEmployees([]);
      setError(
        err?.message ||
        "Unable to load employees."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  const handleAddEmployee = () => {
    clearMessages();
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEditEmployee = (employee) => {
    clearMessages();
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    if (actionLoading) return;

    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleSubmitEmployee = async (formData) => {
    try {
      setActionLoading(true);
      clearMessages();

      if (editingEmployee) {
        await updateEmployee(
          editingEmployee.id,
          formData
        );

        setSuccess(
          "Employee updated successfully."
        );
      } else {
        await createEmployee(formData);

        setSuccess(
          "Employee created successfully."
        );
      }

      setShowForm(false);
      setEditingEmployee(null);

      await loadEmployees();
    } catch (err) {
      console.error(
        "Employee save error:",
        err
      );

      setError(
        err?.message ||
        "Unable to save employee."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleStatusRequest = (
    employee,
    status
  ) => {
    clearMessages();

    setStatusEmployee(employee);
    setStatusAction(status);
  };

  const handleCloseStatusModal = () => {
    if (actionLoading) return;

    setStatusEmployee(null);
    setStatusAction("");
  };
  const handleConfirmStatus = async (selectedStatus = statusAction) => {
    if (!statusEmployee || !selectedStatus) {
      return;
    }

    try {
      setActionLoading(true);
      clearMessages();

      await updateEmployeeStatus(
        statusEmployee.id,
        selectedStatus
      );

      const statusLabel =
        selectedStatus === "TERMINATED"
          ? "terminated"
          : selectedStatus === "INACTIVE"
            ? "marked inactive"
            : "marked active";

      setSuccess(
        `${statusEmployee.name} was ${statusLabel} successfully.`
      );

      setStatusEmployee(null);
      setStatusAction("");

      await loadEmployees();
    } catch (err) {
      console.error(
        "Employee status error:",
        err
      );

      setError(
        err?.message ||
        "Unable to update employee status."
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="employee-page">

      <div className="employee-page-header">
        <div>
          <h1>Employee Management</h1>
          <p>Employees</p>
        </div>

        {canManageEmployees && (
          <button
            type="button"
            className="employee-add-button"
            onClick={handleAddEmployee}
            disabled={actionLoading}
          >
            <span>+</span>
            Add Employee
          </button>
        )}
      </div>

      {error && (
        <div
          className="employee-message employee-error"
          role="alert"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={clearMessages}
            aria-label="Close error"
          >
            ×
          </button>
        </div>
      )}

      {success && (
        <div
          className="employee-message employee-success"
          role="status"
        >
          <span>{success}</span>

          <button
            type="button"
            onClick={clearMessages}
            aria-label="Close success message"
          >
            ×
          </button>
        </div>
      )}

      <EmployeeTiles
        employees={employees}
      />

      <EmployeeTable
        employees={employees}
        loading={loading}
        canManageEmployees={
          canManageEmployees
        }
        canChangeStatus={
          canChangeStatus
        }
        onAddEmployee={
          handleAddEmployee
        }
        onEditEmployee={
          handleEditEmployee
        }
        onStatusRequest={
          handleStatusRequest
        }
      />

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          actionLoading={actionLoading}
          onClose={handleCloseForm}
          onSubmit={
            handleSubmitEmployee
          }
        />
      )}

      {statusEmployee && (
        <StatusModal
          employee={statusEmployee}
          status={statusAction}
          actionLoading={actionLoading}
          onClose={
            handleCloseStatusModal
          }
          onConfirm={
            handleConfirmStatus
          }

          onEditEmployee={
            handleEditEmployee
          }
        />
      )}
    </div>
  );
}

export default Employee;