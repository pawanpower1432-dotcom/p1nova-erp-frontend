import React, { useEffect, useState } from "react";

import "./HolidayForm.css";


function HolidayForm({
  holiday,
  loading,
  onSubmit,
  onClose,
}) {

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    type: "NATIONAL",
    description: "",
  });

  const [formError, setFormError] =
    useState("");


  // =========================================================
  // LOAD EDIT DATA
  // =========================================================

  useEffect(() => {

    if (holiday) {

      setFormData({
        name: holiday.name || "",
        date: holiday.date || "",
        type: holiday.type || "NATIONAL",
        description:
          holiday.description || "",
      });

    } else {

      setFormData({
        name: "",
        date: "",
        type: "NATIONAL",
        description: "",
      });

    }

    setFormError("");

  }, [holiday]);


  // =========================================================
  // INPUT CHANGE
  // =========================================================

  const handleChange = (event) => {

    const {
      name,
      value,
    } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");

  };


  // =========================================================
  // VALIDATION
  // =========================================================

  const validateForm = () => {

    if (!formData.name.trim()) {
      return "Holiday name is required.";
    }

    if (!formData.date) {
      return "Holiday date is required.";
    }

    if (!formData.type) {
      return "Holiday type is required.";
    }

    return "";

  };


  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async (event) => {

    event.preventDefault();

    const validationError =
      validateForm();

    if (validationError) {

      setFormError(
        validationError
      );

      return;

    }

    await onSubmit({
      name: formData.name.trim(),
      date: formData.date,
      type: formData.type,
      description:
        formData.description.trim(),
    });

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="holiday-modal-overlay">

      <div
        className="holiday-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="holiday-form-title"
      >

        {/* ===================================================
            MODAL HEADER
            =================================================== */}

        <div className="holiday-modal-header">

          <div>

            <h2 id="holiday-form-title">

              {holiday
                ? "Edit Holiday"
                : "Add Holiday"}

            </h2>

            <p>

              {holiday
                ? "Update the holiday details below."
                : "Add a new holiday to the company calendar."}

            </p>

          </div>


          <button
            type="button"
            className="holiday-modal-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close"
          >
            ×
          </button>

        </div>


        {/* ===================================================
            FORM
            =================================================== */}

        <form
          className="holiday-form"
          onSubmit={handleSubmit}
        >

          {/* FORM ERROR */}

          {formError && (

            <div className="holiday-form-error">
              {formError}
            </div>

          )}


          {/* HOLIDAY NAME */}

          <div className="holiday-form-field">

            <label htmlFor="holiday-name">
              Holiday Name
              <span>*</span>
            </label>

            <input
              id="holiday-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Independence Day"
              maxLength={100}
              disabled={loading}
              autoComplete="off"
            />

          </div>


          {/* DATE */}

          <div className="holiday-form-field">

            <label htmlFor="holiday-date">
              Holiday Date
              <span>*</span>
            </label>

            <input
              id="holiday-date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              disabled={loading}
            />

          </div>


          {/* TYPE */}

          <div className="holiday-form-field">

            <label htmlFor="holiday-type">
              Holiday Type
              <span>*</span>
            </label>

            <select
              id="holiday-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              disabled={loading}
            >

              <option value="NATIONAL">
                National
              </option>

              <option value="FESTIVAL">
                Festival
              </option>

              <option value="COMPANY">
                Company
              </option>

            </select>

          </div>


          {/* DESCRIPTION */}

          <div className="holiday-form-field">

            <label htmlFor="holiday-description">
              Description
              <span className="optional-label">
                Optional
              </span>
            </label>

            <textarea
              id="holiday-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a short description..."
              maxLength={500}
              rows={4}
              disabled={loading}
            />

            <small>
              {formData.description.length}/500
            </small>

          </div>


          {/* =================================================
              FORM ACTIONS
              ================================================= */}

          <div className="holiday-form-actions">

            <button
              type="button"
              className="holiday-cancel-button"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>


            <button
              type="submit"
              className="holiday-submit-button"
              disabled={loading}
            >

              {loading
                ? holiday
                  ? "Updating..."
                  : "Creating..."
                : holiday
                  ? "Update Holiday"
                  : "Create Holiday"}

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}


export default HolidayForm;