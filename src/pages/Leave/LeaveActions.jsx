import React, { useState } from "react";
import "./LeaveActions.css";

// =========================================================
// P1NOVA ERP
// LEAVE ACTIONS
// =========================================================
// Handles Leave application form.
// API communication is handled by Leave.jsx.
// =========================================================

function LeaveActions({
  actionLoading = false,
  onApplyLeave,
  onSuccess,
}) {
  // =========================================================
  // FORM STATE
  // =========================================================

  const [formData, setFormData] = useState({
    employeeId: "",
    leaveType: "CASUAL",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [formError, setFormError] = useState("");

  // =========================================================
  // CARD OPEN / CLOSE
  // =========================================================

  const [isOpen, setIsOpen] = useState(true);

  // =========================================================
  // HANDLE INPUT CHANGE
  // =========================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");

    if (onSuccess) {
      onSuccess();
    }
  };

  // =========================================================
  // VALIDATE FORM
  // =========================================================

  const validateForm = () => {
    if (!formData.employeeId) {
      return "Employee ID is required.";
    }

    if (!formData.leaveType) {
      return "Leave type is required.";
    }

    if (!formData.startDate) {
      return "Start date is required.";
    }

    if (!formData.endDate) {
      return "End date is required.";
    }

    if (formData.startDate > formData.endDate) {
      return "Start date cannot be after end date.";
    }

    if (!formData.reason.trim()) {
      return "Leave reason is required.";
    }

    return "";
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setFormError(validationError);
      return;
    }

    try {
      setFormError("");

      await onApplyLeave({
        employeeId: Number(formData.employeeId),
        leaveType: formData.leaveType,
        startDate: formData.startDate,
        endDate: formData.endDate,
        reason: formData.reason.trim(),
      });

      // Reset after successful submission.
      setFormData({
        employeeId: "",
        leaveType: "CASUAL",
        startDate: "",
        endDate: "",
        reason: "",
      });
    } catch (err) {
      console.error("Leave form error:", err);
    }
  };

  // =========================================================
  // RESET FORM
  // =========================================================

  const handleReset = () => {
    setFormData({
      employeeId: "",
      leaveType: "CASUAL",
      startDate: "",
      endDate: "",
      reason: "",
    });

    setFormError("");
  };

  // =========================================================
  // TOGGLE CARD
  // =========================================================

  const handleToggle = () => {
    setIsOpen((previous) => !previous);
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="leave-card">

      {/* =====================================================
          CARD HEADER
          ===================================================== */}

      <div className="leave-actions-header">

        <div className="leave-actions-title">

          <div className="leave-actions-icon">
            {isOpen ? "−" : "+"}
          </div>

          <div>
            <h2>Apply Leave</h2>

            <p>
              Submit a new employee leave request.
            </p>
          </div>

        </div>

        <button
          type="button"
          className="leave-actions-toggle"
          onClick={handleToggle}
          aria-label={
            isOpen
              ? "Close Apply Leave"
              : "Open Apply Leave"
          }
          aria-expanded={isOpen}
        >
          <span className={isOpen ? "rotate-up" : "rotate-down"}>
            ⌄
          </span>
        </button>

      </div>


      {/* =====================================================
          FORM
          ===================================================== */}

      {isOpen && (
        <form
          className="leave-form"
          onSubmit={handleSubmit}
        >

          {/* ===================================================
              FORM ERROR
              =================================================== */}

          {formError && (
            <div className="form-error">
              <span className="form-error-icon">!</span>
              <span>{formError}</span>
            </div>
          )}


          {/* ===================================================
              EMPLOYEE ID
              =================================================== */}

          <div className="form-field">

            <label htmlFor="leave-employee-id">
              <span className="field-label-icon employee-icon">
                ●
              </span>
              Employee ID
            </label>

            <input
              id="leave-employee-id"
              name="employeeId"
              type="number"
              min="1"
              value={formData.employeeId}
              onChange={handleChange}
              placeholder="Enter employee ID"
              disabled={actionLoading}
            />

          </div>


          {/* ===================================================
              LEAVE TYPE
              =================================================== */}

          <div className="form-field">

            <label htmlFor="leave-type">
              <span className="field-label-icon type-icon">
                ▣
              </span>
              Leave Type
            </label>

            <select
              id="leave-type"
              name="leaveType"
              value={formData.leaveType}
              onChange={handleChange}
              disabled={actionLoading}
            >
              <option value="CASUAL">
                Casual Leave
              </option>

              <option value="SICK">
                Sick Leave
              </option>

              <option value="EARNED">
                Earned Leave
              </option>

              <option value="UNPAID">
                Unpaid Leave
              </option>
            </select>

          </div>


          {/* ===================================================
              START DATE
              =================================================== */}

          <div className="form-field">

            <label htmlFor="leave-start-date">
              <span className="field-label-icon date-icon">
                ▣
              </span>
              Start Date
            </label>

            <input
              id="leave-start-date"
              name="startDate"
              type="date"
              value={formData.startDate}
              onChange={handleChange}
              min={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              disabled={actionLoading}
            />

          </div>


          {/* ===================================================
              END DATE
              =================================================== */}

          <div className="form-field">

            <label htmlFor="leave-end-date">
              <span className="field-label-icon date-icon">
                ▣
              </span>
              End Date
            </label>

            <input
              id="leave-end-date"
              name="endDate"
              type="date"
              value={formData.endDate}
              onChange={handleChange}
              min={
                formData.startDate ||
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              disabled={actionLoading}
            />

          </div>


          {/* ===================================================
              REASON
              =================================================== */}

          <div className="form-field form-field-full">

            <label htmlFor="leave-reason">
              <span className="field-label-icon reason-icon">
                •••
              </span>
              Reason
            </label>

            <textarea
              id="leave-reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Enter reason for leave"
              rows="4"
              maxLength="500"
              disabled={actionLoading}
            />

            <div className="reason-counter">
              {formData.reason.length}/500
            </div>

          </div>


          {/* ===================================================
              ACTION BUTTONS
              =================================================== */}

          <div className="form-actions">

            <button
              type="button"
              className="secondary-button leave-reset-button"
              onClick={handleReset}
              disabled={actionLoading}
            >
              <span>↻</span>
              Reset
            </button>

            <button
              type="submit"
              className="primary-button leave-submit-button"
              disabled={actionLoading}
            >
              <span>
                {actionLoading ? "..." : "➤"}
              </span>

              {actionLoading
                ? "Submitting..."
                : "Apply Leave"}
            </button>

          </div>

        </form>
      )}

    </div>
  );
}

export default LeaveActions;