import React, { useEffect, useMemo, useState } from "react";
import "./Auth.css";

import UserTable from "./UserTable";
import UserForm from "./UserForm";
import RoleModal from "./RoleModal";

import {
  getAllUsers,
  createUser,
  updateUserRole,
} from "../../services/authService";


function Auth() {

  // =========================================================
  // USERS
  // =========================================================

  const [users, setUsers] = useState([]);

  // =========================================================
  // UI STATE
  // =========================================================

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [selectedUser, setSelectedUser] = useState(null);

  // =========================================================
  // SEARCH & FILTER
  // =========================================================

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");


  // =========================================================
  // LOAD USERS
  // =========================================================

  useEffect(() => {

    loadUsers();

  }, []);


  const loadUsers = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getAllUsers();

      setUsers(Array.isArray(data) ? data : []);

    } catch (err) {

      console.error("Load users error:", err);

      setError(
        err.message || "Unable to load users"
      );

      setUsers([]);

    } finally {

      setLoading(false);
    }
  };


  // =========================================================
  // ADD USER
  // =========================================================

  const handleCreateUser = async (userData) => {

    try {

      setError("");

      await createUser(userData);

      await loadUsers();

      setShowForm(false);

    } catch (err) {

      console.error("Create user error:", err);

      setError(
        err.message || "Unable to create user"
      );

    }
  };


  // =========================================================
  // UPDATE ROLE
  // =========================================================

  const handleRoleChange = async (
    user,
    role
  ) => {

    try {

      setError("");

      await updateUserRole(
        user.username,
        role
      );

      setUsers((current) =>
        current.map((item) =>
          item.id === user.id
            ? {
                ...item,
                role: role,
              }
            : item
        )
      );

      setSelectedUser(null);

    } catch (err) {

      console.error("Role update error:", err);

      setError(
        err.message || "Unable to update role"
      );

    }
  };


  // =========================================================
  // FILTER USERS
  // =========================================================

  const filteredUsers = useMemo(() => {

    return users.filter((user) => {

      const searchValue =
        search.toLowerCase();

      const matchesSearch =
        String(user.id || "")
          .toLowerCase()
          .includes(searchValue) ||

        (user.username || "")
          .toLowerCase()
          .includes(searchValue) ||

        (user.employeeName || "")
          .toLowerCase()
          .includes(searchValue) ||

        (user.email || "")
          .toLowerCase()
          .includes(searchValue) ||

        (user.department || "")
          .toLowerCase()
          .includes(searchValue);

      const matchesRole =
        roleFilter === "All" ||
        user.role === roleFilter;

      return (
        matchesSearch &&
        matchesRole
      );

    });

  }, [users, search, roleFilter]);


  // =========================================================
  // SUMMARY
  // =========================================================

  const totalUsers = users.length;

  const activeUsers =
    users.filter(
      (user) =>
        user.status === "ACTIVE"
    ).length;

  const adminUsers =
    users.filter(
      (user) =>
        user.role === "CEO"
    ).length;

  const inactiveUsers =
    users.filter(
      (user) =>
        user.status === "INACTIVE"
    ).length;


  // =========================================================
  // UI
  // =========================================================

  return (

    <div className="auth-page">

      {/* =====================================================
          PAGE HEADER
      ====================================================== */}

      <div className="page-header">

        <div>

          <h1>
            Authentication & Access
          </h1>

          <p>
            Manage system users, roles and access permissions.
          </p>

        </div>


        <button
          className="primary-button"
          onClick={() =>
            setShowForm(true)
          }
        >
          + Add User
        </button>

      </div>


      {/* =====================================================
          ERROR
      ====================================================== */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* =====================================================
          ADD USER FORM
      ====================================================== */}

      {showForm && (

        <UserForm

          onSave={handleCreateUser}

          onCancel={() =>
            setShowForm(false)
          }

        />

      )}


      {/* =====================================================
          SUMMARY
      ====================================================== */}

      <div className="auth-summary">

        <div className="summary-card">

          <span>
            Total Users
          </span>

          <strong>
            {totalUsers}
          </strong>

          <small>
            Registered system users
          </small>

        </div>


        <div className="summary-card">

          <span>
            Active Users
          </span>

          <strong>
            {activeUsers}
          </strong>

          <small>
            Currently active
          </small>

        </div>


        <div className="summary-card">

          <span>
            Administrators
          </span>

          <strong>
            {adminUsers}
          </strong>

          <small>
            Users with admin access
          </small>

        </div>


        <div className="summary-card">

          <span>
            Inactive Users
          </span>

          <strong>
            {inactiveUsers}
          </strong>

          <small>
            Access currently disabled
          </small>

        </div>

      </div>


      {/* =====================================================
          USER TABLE
      ====================================================== */}

      <UserTable

        users={users}

        filteredUsers={filteredUsers}

        loading={loading}

        search={search}

        onSearch={setSearch}

        roleFilter={roleFilter}

        onRoleFilter={setRoleFilter}

        onRoleClick={setSelectedUser}

      />


      {/* =====================================================
          ROLE MODAL
      ====================================================== */}

      {selectedUser && (

        <RoleModal

          user={selectedUser}

          onUpdate={handleRoleChange}

          onClose={() =>
            setSelectedUser(null)
          }

        />

      )}

    </div>

  );
}


export default Auth;