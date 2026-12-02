import React from "react";

import "./DepartmentTable.css";


function DepartmentTable({
  departments,
  loading,
  search,
  onEdit,
  onDelete,
}) {

  // =========================================================
  // LOADING STATE
  // =========================================================

  if (loading) {

    return (

      <div className="department-table-card">

        <div className="department-loading">

          <div className="department-spinner"></div>

          <p>
            Loading departments...
          </p>

        </div>

      </div>

    );

  }


  // =========================================================
  // EMPTY STATE
  // =========================================================

  if (!departments.length) {

    return (

      <div className="department-table-card">

        <div className="department-empty">

          <div className="department-empty-icon">
            🏢
          </div>

          {search ? (

            <>
              <h3>
                No Matching Departments
              </h3>

              <p>
                No departments match your
                search.
              </p>
            </>

          ) : (

            <>
              <h3>
                No Departments Found
              </h3>

              <p>
                No departments are available
                at the moment.
              </p>
            </>

          )}

        </div>

      </div>

    );

  }


  // =========================================================
  // TABLE
  // =========================================================

  return (

    <div className="department-table-card">


      {/* =====================================================
          TABLE HEADER
          ===================================================== */}

      <div className="department-table-header">

        <div>

          <h2>
            Department Directory
          </h2>

          <p>
            View and manage registered
            organizational departments.
          </p>

        </div>


        <div className="department-record-count">

          {departments.length}{" "}

          {departments.length === 1
            ? "Department"
            : "Departments"}

        </div>

      </div>


      {/* =====================================================
          TABLE WRAPPER
          ===================================================== */}

      <div className="department-table-wrapper">

        <table className="department-table">


          {/* =================================================
              TABLE HEAD
              ================================================= */}

          <thead>

            <tr>

              <th>
                ID
              </th>

              <th>
                Department
              </th>

              <th>
                Code
              </th>

              <th className="department-actions-column">
                Actions
              </th>

            </tr>

          </thead>


          {/* =================================================
              TABLE BODY
              ================================================= */}

          <tbody>

            {departments.map(
              (department) => (

                <tr
                  key={department.id}
                >


                  {/* ID */}

                  <td>

                    <span className="department-id">
                      {department.id}
                    </span>

                  </td>


                  {/* DEPARTMENT */}

                  <td>

                    <div className="department-name-cell">

                      <span className="department-avatar">

                        {department.departmentName
                          ?.charAt(0)
                          ?.toUpperCase() ||
                          "D"}

                      </span>

                      <span className="department-name">

                        {department.departmentName ||
                          "Unnamed Department"}

                      </span>

                    </div>

                  </td>


                  {/* CODE */}

                  <td>

                    <span className="department-code">

                      {department.departmentCode ||
                        "—"}

                    </span>

                  </td>


                  {/* ACTIONS */}

                  <td>

                    <div className="department-row-actions">


                      {/* EDIT */}

                      <button
                        type="button"
                        className="department-edit-button"
                        onClick={() =>
                          onEdit(
                            department
                          )
                        }
                      >
                        Edit
                      </button>


                      {/* DELETE */}

                      <button
                        type="button"
                        className="department-delete-button"
                        onClick={() =>
                          onDelete(
                            department
                          )
                        }
                      >
                        Delete
                      </button>


                    </div>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}


export default DepartmentTable;