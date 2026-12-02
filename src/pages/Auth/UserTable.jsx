import React from "react";

import "./UserTable.css";


// =========================================================
// USER TABLE
// =========================================================
// Responsible for:
// 1. Displaying users
// 2. Search
// 3. Role filter
// 4. User information
// 5. Opening Role Modal
// =========================================================

function UserTable({
  users,
  filteredUsers,
  loading,
  search,
  onSearch,
  roleFilter,
  onRoleFilter,
  onRoleClick,
}) {

  // =========================================================
  // LOADING STATE
  // =========================================================

  if (loading) {

    return (
      <div className="table-loading">
        Loading users...
      </div>
    );

  }


  // =========================================================
  // TABLE
  // =========================================================

  return (

    <div className="auth-card">

      {/* =====================================================
          CARD HEADER
      ====================================================== */}

      <div className="card-header">

        <div>

          <h2>
            System Users
          </h2>

          <p>
            Manage authentication accounts and user access.
          </p>

        </div>


        {/* ===================================================
            SEARCH + ROLE FILTER
        ==================================================== */}

        <div className="auth-filters">

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              onSearch(e.target.value)
            }
          />


          <select
            value={roleFilter}
            onChange={(e) =>
              onRoleFilter(e.target.value)
            }
          >

            <option value="All">
              All Roles
            </option>

            <option value="CEO">
              CEO
            </option>

            <option value="MANAGER">
              Manager
            </option>

            <option value="HR">
              HR
            </option>

            <option value="TEAM_LEAD">
              Team Lead
            </option>

            <option value="EMPLOYEE">
              Employee
            </option>

          </select>

        </div>

      </div>


      {/* =====================================================
          TABLE
      ====================================================== */}

      <div className="table-wrapper">

        <table className="auth-table">

          <thead>

            <tr>

              <th>ID</th>

              <th>USER</th>

              <th>ROLE</th>

              <th>DEPARTMENT</th>

              <th>LAST LOGIN</th>

              <th>STATUS</th>

              <th>ACTION</th>

            </tr>

          </thead>


          <tbody>

            {filteredUsers.length > 0 ? (

              filteredUsers.map((user) => (

                <tr key={user.id}>

                  {/* =========================================
                      ID
                  ========================================== */}

                  <td>
                    {user.id}
                  </td>


                  {/* =========================================
                      USER
                  ========================================== */}

                  <td>

                    <div className="user-cell">

                      <div className="user-avatar">

                        {(
                          user.employeeName ||
                          user.username ||
                          "U"
                        )
                          .charAt(0)
                          .toUpperCase()}

                      </div>


                      <div>

                        <strong>
                          {user.employeeName ||
                            user.username ||
                            "-"}
                        </strong>

                        <small>
                          {user.username || "-"}
                        </small>

                      </div>

                    </div>

                  </td>


                  {/* =========================================
                      ROLE
                  ========================================== */}

                  <td>

                    <span className="role-badge">

                      {user.role || "-"}

                    </span>

                  </td>


                  {/* =========================================
                      DEPARTMENT
                  ========================================== */}

                  <td>
                    {user.department || "-"}
                  </td>


                  {/* =========================================
                      LAST LOGIN
                  ========================================== */}

                  <td>

                    {user.lastLogin
                      ? new Date(
                          user.lastLogin
                        ).toLocaleString()
                      : "Never"}

                  </td>


                  {/* =========================================
                      STATUS
                  ========================================== */}

                  <td>

                    <span
                      className={`status-badge ${
                        (
                          user.status ||
                          "INACTIVE"
                        ).toLowerCase()
                      }`}
                    >

                      <span className="status-dot">
                      </span>

                      {user.status || "INACTIVE"}

                    </span>

                  </td>


                  {/* =========================================
                      ACTION
                  ========================================== */}

                  <td>

                    <button
                      type="button"
                      className="status-action-button"
                      title="Change Role"
                      onClick={() =>
                        onRoleClick(user)
                      }
                    >
                      ⋮
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="empty-state"
                >

                  No users found.

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}


export default UserTable;