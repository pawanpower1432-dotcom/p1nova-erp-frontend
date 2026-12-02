import React, {
  useEffect,
  useState,
} from "react";

import "./DepartmentForm.css";


function DepartmentForm({
  department,
  submitting,
  onSave,
  onClose,
}) {

  // =========================================================
  // FORM STATE
  // =========================================================

  const [formData, setFormData] =
    useState({
      departmentName: "",
      departmentCode: "",
    });

  const [errors, setErrors] =
    useState({
      departmentName: "",
      departmentCode: "",
    });


  // =========================================================
  // INITIALIZE FORM
  // =========================================================

  useEffect(() => {

    if (department) {

      setFormData({
        departmentName:
          department.departmentName || "",

        departmentCode:
          department.departmentCode || "",
      });

    } else {

      setFormData({
        departmentName: "",
        departmentCode: "",
      });

    }

    setErrors({
      departmentName: "",
      departmentCode: "",
    });

  }, [department]);


  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (
    event
  ) => {

    const {
      name,
      value,
    } = event.target;

    setFormData(
      (previous) => ({
        ...previous,
        [name]: value,
      })
    );

    setErrors(
      (previous) => ({
        ...previous,
        [name]: "",
      })
    );

  };


  // =========================================================
  // VALIDATE FORM
  // =========================================================

  const validate = () => {

    const nextErrors = {
      departmentName: "",
      departmentCode: "",
    };


    const name =
      formData.departmentName.trim();

    const code =
      formData.departmentCode.trim();


    if (!name) {

      nextErrors.departmentName =
        "Department name is required.";

    }


    if (!code) {

      nextErrors.departmentCode =
        "Department code is required.";

    }


    setErrors(nextErrors);


    return (
      !nextErrors.departmentName &&
      !nextErrors.departmentCode
    );

  };


  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (
    event
  ) => {

    event.preventDefault();


    if (!validate()) {
      return;
    }


    onSave({
      departmentName:
        formData.departmentName.trim(),

      departmentCode:
        formData.departmentCode
          .trim()
          .toUpperCase(),
    });

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div
      className="department-modal-overlay"
      onMouseDown={(event) => {

        if (
          event.target ===
          event.currentTarget
        ) {

          if (!submitting) {
            onClose();
          }

        }

      }}
    >

      <div
        className="department-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="department-form-title"
      >


        {/* =================================================
            MODAL HEADER
            ================================================= */}

        <div className="department-modal-header">

          <div>

            <h2 id="department-form-title">

              {department
                ? "Edit Department"
                : "Add Department"}

            </h2>

            <p>

              {department
                ? "Update department information."
                : "Create a new organizational department."}

            </p>

          </div>


          <button
            type="button"
            className="department-modal-close"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close"
          >
            ×
          </button>

        </div>


        {/* =================================================
            FORM
            ================================================= */}

        <form
          className="department-form"
          onSubmit={handleSubmit}
          noValidate
        >


          {/* =================================================
              DEPARTMENT NAME
              ================================================= */}

          <div className="department-form-field">

            <label htmlFor="departmentName">

              Department Name

              <span>
                *
              </span>

            </label>


            <input
              id="departmentName"
              name="departmentName"
              type="text"
              value={
                formData.departmentName
              }
              onChange={
                handleChange
              }
              placeholder="e.g. Human Resources"
              autoComplete="off"
              disabled={submitting}
              className={
                errors.departmentName
                  ? "has-error"
                  : ""
              }
            />


            {errors.departmentName && (

              <small>
                {errors.departmentName}
              </small>

            )}

          </div>


          {/* =================================================
              DEPARTMENT CODE
              ================================================= */}

          <div className="department-form-field">

            <label htmlFor="departmentCode">

              Department Code

              <span>
                *
              </span>

            </label>


            <input
              id="departmentCode"
              name="departmentCode"
              type="text"
              value={
                formData.departmentCode
              }
              onChange={
                handleChange
              }
              placeholder="e.g. HR"
              maxLength={20}
              autoComplete="off"
              disabled={submitting}
              className={
                errors.departmentCode
                  ? "has-error"
                  : ""
              }
            />


            {errors.departmentCode && (

              <small>
                {errors.departmentCode}
              </small>

            )}


            <div className="department-code-hint">

              Department code will be stored
              in uppercase.

            </div>

          </div>


          {/* =================================================
              FORM ACTIONS
              ================================================= */}

          <div className="department-form-actions">


            {/* CANCEL */}

            <button
              type="button"
              className="department-cancel-button"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>


            {/* SAVE */}

            <button
              type="submit"
              className="department-submit-button"
              disabled={submitting}
            >

              {submitting ? (

                <>
                  <span className="department-button-spinner"></span>

                  {department
                    ? "Updating..."
                    : "Creating..."}
                </>

              ) : (

                department
                  ? "Update Department"
                  : "Create Department"

              )}

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}


export default DepartmentForm;