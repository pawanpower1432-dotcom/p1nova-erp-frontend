import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./Department.css";

import {
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../services/departmentService";

import DepartmentSummary from "./DepartmentSummary";
import DepartmentActions from "./DepartmentActions";
import DepartmentTable from "./DepartmentTable";
import DepartmentForm from "./DepartmentForm";
import DeleteDepartmentModal from "./DeleteDepartmentModal";


function Department() {

  // =========================================================
  // STATE
  // =========================================================

  const [departments, setDepartments] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingDepartment, setEditingDepartment] =
    useState(null);

  const [deleteTarget, setDeleteTarget] =
    useState(null);


  // =========================================================
  // LOAD DEPARTMENTS
  // ========================================================


  // =========================================================
  // LOAD ALL DEPARTMENTS
  // =========================================================

  const loadDepartments = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getAllDepartments();

      setDepartments(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load departments error:",
        err
      );

      setDepartments([]);

      setError(
        err.message ||
        "Unable to load departments."
      );

    } finally {

      setLoading(false);

    }

  };

   useEffect(() => {

    loadDepartments();

  }, []);


  // =========================================================
  // SUMMARY
  // =========================================================

  const totalDepartments =
    departments.length;


  const searchResults =
    useMemo(() => {

      const value =
        search
          .trim()
          .toLowerCase();

      if (!value) {
        return departments;
      }

      return departments.filter(
        (department) =>
          department.departmentName
            ?.toLowerCase()
            .includes(value) ||

          department.departmentCode
            ?.toLowerCase()
            .includes(value)
      );

    }, [
      departments,
      search,
    ]);


  // =========================================================
  // OPEN ADD FORM
  // =========================================================

  const handleAddDepartment = () => {

    setEditingDepartment(null);

    setError("");

    setSuccess("");

    setShowForm(true);

  };


  // =========================================================
  // OPEN EDIT FORM
  // =========================================================

  const handleEditDepartment = (
    department
  ) => {

    setEditingDepartment(
      department
    );

    setError("");

    setSuccess("");

    setShowForm(true);

  };


  // =========================================================
  // CLOSE FORM
  // =========================================================

  const handleCloseForm = () => {

    if (actionLoading) {
      return;
    }

    setShowForm(false);

    setEditingDepartment(null);

  };


  // =========================================================
  // CREATE / UPDATE
  // =========================================================

  const handleSaveDepartment = async (
    formData
  ) => {

    try {

      setActionLoading(true);

      setError("");
      setSuccess("");


      if (editingDepartment) {

        await updateDepartment(
          editingDepartment.id,
          formData
        );

        setSuccess(
          "Department updated successfully."
        );

      } else {

        await createDepartment(
          formData
        );

        setSuccess(
          "Department created successfully."
        );

      }


      setShowForm(false);

      setEditingDepartment(null);

      await loadDepartments();

    } catch (err) {

      console.error(
        "Save department error:",
        err
      );

      setError(
        err.message ||
        "Unable to save department."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // OPEN DELETE CONFIRMATION
  // =========================================================

  const handleDeleteRequest = (
    department
  ) => {

    setDeleteTarget(
      department
    );

    setError("");

    setSuccess("");

  };


  // =========================================================
  // CLOSE DELETE CONFIRMATION
  // =========================================================

  const handleCloseDelete = () => {

    if (actionLoading) {
      return;
    }

    setDeleteTarget(null);

  };


  // =========================================================
  // DELETE DEPARTMENT
  // =========================================================

  const handleDeleteDepartment = async () => {

    if (!deleteTarget?.id) {
      return;
    }


    try {

      setActionLoading(true);

      setError("");
      setSuccess("");


      const response =
        await deleteDepartment(
          deleteTarget.id
        );


      setSuccess(
        typeof response === "string" &&
        response.trim()
          ? response
          : "Department deleted successfully."
      );


      setDeleteTarget(null);

      await loadDepartments();

    } catch (err) {

      console.error(
        "Delete department error:",
        err
      );

      setError(
        err.message ||
        "Unable to delete department."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // REFRESH
  // =========================================================

  const handleRefresh = async () => {

    setError("");

    setSuccess("");

    await loadDepartments();

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="department-page">


      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <div>

          <h1>
            Department Management
          </h1>

          <p>
            Manage organizational departments
            and department codes.
          </p>

        </div>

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
          SUCCESS
          ===================================================== */}

      {success && (

        <div className="success-message">
          {success}
        </div>

      )}


      {/* =====================================================
          SUMMARY COMPONENT
          ===================================================== */}

      <DepartmentSummary
        totalDepartments={
          totalDepartments
        }

        searchResults={
          searchResults.length
        }
      />


      {/* =====================================================
          DEPARTMENT ACTIONS COMPONENT
          ===================================================== */}

      <DepartmentActions
        search={search}

        onSearchChange={
          setSearch
        }

        onAddDepartment={
          handleAddDepartment
        }

        onRefresh={
          handleRefresh
        }

        loading={loading}
      />


      {/* =====================================================
          DEPARTMENT TABLE COMPONENT
          ===================================================== */}

      <DepartmentTable
        departments={
          searchResults
        }

        loading={
          loading
        }

        search={
          search
        }

        onEdit={
          handleEditDepartment
        }

        onDelete={
          handleDeleteRequest
        }
      />


      {/* =====================================================
          DEPARTMENT FORM COMPONENT
          ===================================================== */}

      {showForm && (

        <DepartmentForm
          department={
            editingDepartment
          }

          submitting={
            actionLoading
          }

          onSave={
            handleSaveDepartment
          }

          onClose={
            handleCloseForm
          }
        />

      )}


      {/* =====================================================
          DELETE CONFIRMATION
          ===================================================== */}

      {deleteTarget && (

        <DeleteDepartmentModal
          department={
            deleteTarget
          }

          deleting={
            actionLoading
          }

          onConfirm={
            handleDeleteDepartment
          }

          onClose={
            handleCloseDelete
          }
        />

      )}

    </div>

  );

}


export default Department;