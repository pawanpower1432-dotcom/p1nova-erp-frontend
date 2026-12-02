import React, { useMemo, useState } from "react";
import "./EmployeeTable.css";

function EmployeeTable({
  employees = [],
  loading = false,
  canManageEmployees = false,
  canChangeStatus = false,
  onAddEmployee,
  onEditEmployee,
  onStatusRequest,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  /* =====================================================
     FILTERED EMPLOYEES
     ===================================================== */

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch =
        !query ||
        employee.name?.toLowerCase().includes(query) ||
        String(employee.id ?? "").includes(query) ||
        employee.email?.toLowerCase().includes(query) ||
        employee.phone?.includes(query) ||
        employee.departmentName
          ?.toLowerCase()
          .includes(query) ||
        employee.shiftName
          ?.toLowerCase()
          .includes(query) ||
        employee.designation
          ?.toLowerCase()
          .includes(query);

      const matchesFilter =
        statusFilter === "ALL" ||
        employee.status === statusFilter ||
        (statusFilter === "SHIFT_1" &&
          employee.shiftName?.toUpperCase() === "SHIFT_1") ||
        (statusFilter === "SHIFT_2" &&
          employee.shiftName?.toUpperCase() === "SHIFT_2");

      return matchesSearch && matchesFilter;
    });
  }, [employees, search, statusFilter]);

  /* =====================================================
     PAGINATION
     ===================================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredEmployees.length / pageSize
    )
  );

  const safePage = Math.min(
    currentPage,
    totalPages
  );

  const paginatedEmployees =
    filteredEmployees.slice(
      (safePage - 1) * pageSize,
      safePage * pageSize
    );

  const startRecord =
    filteredEmployees.length === 0
      ? 0
      : (safePage - 1) * pageSize + 1;

  const endRecord = Math.min(
    safePage * pageSize,
    filteredEmployees.length
  );

  /* =====================================================
     SEARCH
     ===================================================== */

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  /* =====================================================
     STATUS FILTER
     ===================================================== */

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  /* =====================================================
     PAGE SIZE
     ===================================================== */

  const handlePageSize = (value) => {
    setPageSize(Number(value));
    setCurrentPage(1);
  };

  /* =====================================================
     EXPORT
     ===================================================== */

  const handleExport = () => {
    if (filteredEmployees.length === 0) {
      return;
    }

    const headers = [
      "Employee",
      "ID",
      "Department",
      "Shift",
      "Designation",
      "Email",
      "Phone",
      "Status",
    ];

    const rows = filteredEmployees.map(
      (employee) => [
        employee.name,
        employee.id,
        employee.departmentName,
        employee.shiftName || "Not Assigned",
        employee.designation,
        employee.email,
        employee.phone,
        employee.status,
      ]
    );

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(
                value ?? ""
              ).replace(
                /"/g,
                '""'
              )}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csv],
      {
        type:
          "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;
    link.download =
      "employees.csv";

    document.body.appendChild(
      link
    );

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
  };

  /* =====================================================
     HELPERS
     ===================================================== */

  const getInitials = (name = "") => {
    const parts = name
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) {
      return "?";
    }

    if (parts.length === 1) {
      return parts[0]
        .charAt(0)
        .toUpperCase();
    }

    return (
      parts[0]
        .charAt(0)
        .toUpperCase() +
      parts[parts.length - 1]
        .charAt(0)
        .toUpperCase()
    );
  };

  const getPhotoUrl = (
    profilePhotoUrl
  ) => {
    if (!profilePhotoUrl) {
      return "";
    }

    if (
      profilePhotoUrl.startsWith("http")
    ) {
      return profilePhotoUrl;
    }

    return `http://localhost:8080${profilePhotoUrl}`;
  };

  const formatStatus = (status) => {
    if (!status) {
      return "Unknown";
    }

    return status
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(
        /\b\w/g,
        (char) =>
          char.toUpperCase()
      );
  };

  const formatShift = (shiftName) => {
    if (!shiftName) {
      return "Not Assigned";
    }

    return shiftName
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(
        /\b\w/g,
        (char) =>
          char.toUpperCase()
      );
  };

  const getShiftClass = (shiftName) => {
    if (!shiftName) {
      return "shift-not-assigned";
    }

    return `shift-${shiftName
      .toLowerCase()
      .replace(/\s+/g, "-")}`;
  };

  /* =====================================================
     DIRECT ACTION
     ===================================================== */

  const handleActionClick = (employee) => {
    if (!onStatusRequest) {
      return;
    }

    /*
     * No small action menu.
     * Directly opens the large StatusModal
     * from Employee.jsx.
     */
    onStatusRequest(
      employee,
      employee.status
    );
  };

  /* =====================================================
     RENDER
     ===================================================== */

  return (
    <section className="employee-table-section">

      {/* =================================================
          TOOLBAR
          ================================================= */}

      <div className="employee-table-toolbar">

        <div className="employee-table-title">

          <h2>
            Employee List
          </h2>

          <span>
            {filteredEmployees.length}{" "}
            {filteredEmployees.length === 1
              ? "Employee"
              : "Employees"}
          </span>

        </div>

        <div className="employee-table-tools">

          {/* SEARCH */}

          <div className="employee-search">

            <span className="employee-search-icon">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(event) =>
                handleSearch(
                  event.target.value
                )
              }
              placeholder="Search employees..."
            />

          </div>

          {/* STATUS FILTER */}

          <select
            className="employee-filter"
            value={statusFilter}
            onChange={(event) =>
              handleStatusFilter(
                event.target.value
              )
            }
            aria-label="Filter employees by status"
          >

            <option value="ALL">
              All Status
            </option>

            <option value="ACTIVE">
              Active
            </option>

            <option value="INACTIVE">
              Inactive
            </option>

            <option value="TERMINATED">
              Terminated
            </option>

            <option value="SHIFT_1">
              Shift 1
            </option>

            <option value="SHIFT_2">
              Shift 2
            </option>

          </select>

          {/* EXPORT */}

          <button
            type="button"
            className="employee-tool-button"
            onClick={handleExport}
            disabled={
              filteredEmployees.length === 0
            }
          >
            Export
          </button>

          {/* ADD EMPLOYEE */}

          {canManageEmployees && (
            <button
              type="button"
              className="employee-tool-primary"
              onClick={onAddEmployee}
            >
              <span>+</span>
              Add Employee
            </button>
          )}

        </div>

      </div>

      {/* =================================================
          TABLE
          ================================================= */}

      <div className="employee-table-container">

        <table>

          <colgroup>

            <col className="employee-column" />

            <col className="id-column" />

            <col className="department-column" />

            <col className="shift-column" />

            <col className="designation-column" />

            <col className="email-column" />

            <col className="phone-column" />

            <col className="status-column" />

            <col className="action-column" />

          </colgroup>

          <thead>

            <tr>

              <th>
                EMPLOYEE
              </th>

              <th>
                ID
              </th>

              <th>
                DEPARTMENT
              </th>

              <th>
                SHIFT
              </th>

              <th>
                DESIGNATION
              </th>

              <th>
                EMAIL
              </th>

              <th>
                PHONE
              </th>

              <th>
                STATUS
              </th>

              <th>
                ACTION
              </th>

            </tr>

          </thead>

          <tbody>

            {/* LOADING */}

            {loading && (
              <tr>

                <td
                  colSpan="9"
                  className="employee-table-state"
                >
                  Loading employees...
                </td>

              </tr>
            )}

            {/* EMPTY */}

            {!loading &&
              paginatedEmployees.length === 0 && (
                <tr>

                  <td
                    colSpan="9"
                    className="employee-table-state"
                  >
                    No employees found.
                  </td>

                </tr>
              )}

            {/* EMPLOYEES */}

            {!loading &&
              paginatedEmployees.map(
                (employee) => (

                  <tr
                    key={employee.id}
                  >

                    {/* =========================
                        EMPLOYEE
                        ========================= */}

                    <td>

                      <div className="employee-info">

                        {employee.profilePhotoUrl ? (
                          <img
                            className="employee-avatar employee-photo"
                            src={getPhotoUrl(
                              employee.profilePhotoUrl
                            )}
                            alt={`${employee.name}'s profile`}
                            onError={(event) => {

                              event.currentTarget.style.display =
                                "none";

                              const fallback =
                                event.currentTarget
                                  .nextElementSibling;

                              if (fallback) {
                                fallback.style.display =
                                  "flex";
                              }

                            }}
                          />
                        ) : null}

                        <div
                          className="employee-avatar employee-avatar-fallback"
                          style={{
                            display:
                              employee.profilePhotoUrl
                                ? "none"
                                : "flex",
                          }}
                        >
                          {getInitials(
                            employee.name
                          )}
                        </div>

                        <strong>
                          {employee.name ||
                            "—"}
                        </strong>

                      </div>

                    </td>

                    {/* =========================
                        ID
                        ========================= */}

                    <td>
                      #{employee.id}
                    </td>

                    {/* =========================
                        DEPARTMENT
                        ========================= */}

                    <td>
                      {employee.departmentName ||
                        "—"}
                    </td>

                    {/* =========================
                        SHIFT
                        ========================= */}

                    <td>

                      <span
                        className={`employee-shift-badge ${getShiftClass(
                          employee.shiftName
                        )}`}
                      >

                        <span className="shift-dot" />

                        <span className="shift-text">
                          {formatShift(
                            employee.shiftName
                          )}
                        </span>

                      </span>

                    </td>

                    {/* =========================
                        DESIGNATION
                        ========================= */}

                    <td>
                      {employee.designation ||
                        "—"}
                    </td>

                    {/* =========================
                        EMAIL
                        ========================= */}

                    <td
                      title={
                        employee.email || ""
                      }
                    >
                      {employee.email ||
                        "—"}
                    </td>

                    {/* =========================
                        PHONE
                        ========================= */}

                    <td>
                      {employee.phone ||
                        "—"}
                    </td>

                    {/* =========================
                        STATUS
                        ========================= */}

                    <td>

                      <span
                        className={`status-badge status-${(
                          employee.status ||
                          "UNKNOWN"
                        ).toLowerCase()}`}
                      >

                        <span className="status-dot" />

                        <span className="status-text">
                          {formatStatus(
                            employee.status
                          )}
                        </span>

                      </span>

                    </td>

                    {/* =========================
                        ACTION
                        ========================= */}

                    <td>

                      <div className="employee-action-wrapper">

                        <button
                          type="button"
                          className="status-action-button"
                          onClick={() =>
                            handleActionClick(
                              employee
                            )
                          }
                          aria-label={`Open actions for ${employee.name}`}
                        >

                          <span />
                          <span />
                          <span />

                        </button>

                      </div>

                    </td>

                  </tr>

                )
              )}

          </tbody>

        </table>

      </div>

      {/* =================================================
          FOOTER
          ================================================= */}

      <div className="employee-table-footer">

        <div className="employee-records-info">

          Showing{" "}
          {startRecord}
          {"–"}
          {endRecord}
          {" of "}
          {filteredEmployees.length}

        </div>

        <div className="employee-pagination">

          <select
            value={pageSize}
            onChange={(event) =>
              handlePageSize(
                event.target.value
              )
            }
            aria-label="Employees per page"
          >

            <option value="5">
              5
            </option>

            <option value="10">
              10
            </option>

            <option value="20">
              20
            </option>

            <option value="50">
              50
            </option>

          </select>

          <button
            type="button"
            onClick={() =>
              setCurrentPage(
                (page) =>
                  Math.max(
                    page - 1,
                    1
                  )
              )
            }
            disabled={safePage === 1}
            aria-label="Previous page"
          >
            ‹
          </button>

          <span>
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() =>
              setCurrentPage(
                (page) =>
                  Math.min(
                    totalPages,
                    page + 1
                  )
              )
            }
            disabled={
              safePage === totalPages
            }
            aria-label="Next page"
          >
            ›
          </button>

        </div>

      </div>

    </section>
  );
}

export default EmployeeTable;