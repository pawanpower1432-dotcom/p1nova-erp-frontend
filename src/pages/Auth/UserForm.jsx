import React, { useState } from "react";

import "./UserForm.css";


// =========================================================
// USER FORM
// =========================================================
// Responsible for:
// 1. Add User form
// 2. Form input handling
// 3. Sending user data to parent
// 4. Cancel / Save actions
//
// API calls are NOT handled here.
// =========================================================

function UserForm({
  onSave,
  onCancel,
}) {

  const [formData, setFormData] = useState({
    employeeId: "",
    username: "",
    password: "",
    role: "EMPLOYEE",
  });

  const [saving, setSaving] = useState(false);


  // =========================================================
  // INPUT CHANGE
  // =========================================================

  const handleInputChange = (event) => {

    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

  };


  // =========================================================
  // SAVE USER
  // =========================================================

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (saving) {
      return;
    }

    try {

      setSaving(true);

      await onSave(formData);

    } finally {

      setSaving(false);

    }

  };


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="user-form-card">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="form-header">

        <div>

          <h2>
            Add New User
          </h2>

          <p>
            Create a system authentication account.
          </p>

        </div>

      </div>


      {/* =====================================================
          FORM
      ====================================================== */}

      <form onSubmit={handleSubmit}>

        <div className="form-grid">


          {/* =================================================
              EMPLOYEE ID
          ================================================== */}

          <div className="form-field">

            <label>
              Employee ID
            </label>

            <input
              type="number"
              name="employeeId"
              placeholder="Enter employee ID"
              value={formData.employeeId}
              onChange={handleInputChange}
              min="1"
              required
              disabled={saving}
            />

          </div>


          {/* =================================================
              USERNAME
          ================================================== */}

          <div className="form-field">

            <label>
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={formData.username}
              onChange={handleInputChange}
              required
              disabled={saving}
            />

          </div>


          {/* =================================================
              PASSWORD
          ================================================== */}

          <div className="form-field">

            <label>
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleInputChange}
              required
              disabled={saving}
            />

          </div>


          {/* =================================================
              ROLE
          ================================================== */}

          <div className="form-field">

            <label>
              Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              required
              disabled={saving}
            >

              <option value="EMPLOYEE">
                Employee
              </option>

              <option value="TEAM_LEAD">
                Team Lead
              </option>

              <option value="HR">
                HR
              </option>

              <option value="MANAGER">
                Manager
              </option>

              <option value="CEO">
                CEO
              </option>

            </select>

          </div>

        </div>


        {/* =====================================================
            ACTIONS
        ====================================================== */}

        <div className="form-actions">

          <button
            type="button"
            className="secondary-button"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>


          <button
            type="submit"
            className="primary-button"
            disabled={saving}
          >

            {saving
              ? "Creating..."
              : "Create User"}

          </button>

        </div>

      </form>

    </div>

  );

}


export default UserForm;