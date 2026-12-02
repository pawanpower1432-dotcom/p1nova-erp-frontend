import React, { useState } from "react";
import "./RoleModal.css";

const roles = [
  {
    value: "CEO",
    label: "CEO",
    color: "#7c3aed",
    background: "#f5f0ff",
  },
  {
    value: "MANAGER",
    label: "Manager",
    color: "#2563eb",
    background: "#eff6ff",
  },
  {
    value: "HR",
    label: "HR",
    color: "#059669",
    background: "#ecfdf5",
  },
  {
    value: "TEAM_LEAD",
    label: "Team Lead",
    color: "#ea580c",
    background: "#fff7ed",
  },
  {
    value: "EMPLOYEE",
    label: "Employee",
    color: "#65a30d",
    background: "#f7fee7",
  },
];

function RoleModal({ user, onClose, onUpdate }) {

  const [selectedRole, setSelectedRole] = useState(
    user?.role || "EMPLOYEE"
  );

  if (!user) return null;

  const currentRole =
    roles.find((role) => role.value === user.role) ||
    roles.find((role) => role.value === "EMPLOYEE");

  const handleUpdate = () => {
    onUpdate(user,selectedRole);
  };

  return (
    <div className="role-modal-overlay">

      <div className="role-modal">

        <div className="role-modal-header">

          <div>
            <h2>Update Role</h2>

            <p>
              Change role for{" "}
              <strong>{user.name}</strong>
            </p>
          </div>

          <button
            className="role-close-button"
            onClick={onClose}
          >
            ×
          </button>

        </div>


        <div className="role-options">

          {roles.map((role) => (

            <button
              key={role.value}
              type="button"
              className={`role-option ${
                selectedRole === role.value
                  ? "selected"
                  : ""
              }`}
              style={{
                "--role-color": role.color,
                "--role-bg": role.background,
              }}
              onClick={() =>
                setSelectedRole(role.value)
              }
            >

              <span className="role-icon">
                {role.label.charAt(0).toUpperCase()}
              </span>

              <span className="role-name">
                {role.label}
              </span>

            </button>

          ))}

        </div>


        <div className="role-modal-footer">

          <button
            className="role-cancel-button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="role-update-button"
            onClick={handleUpdate}
          >
            Update Role
          </button>

        </div>

      </div>

    </div>
  );
}

export default RoleModal;