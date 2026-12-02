import React from "react";

import "./DepartmentActions.css";


function DepartmentActions({
  search,
  onSearchChange,
  onAddDepartment,
  onRefresh,
  loading,
}) {

  return (

    <div className="department-actions">


      {/* =====================================================
          SEARCH
          ===================================================== */}

      <div className="department-search">

        <span className="department-search-icon">
          ⌕
        </span>

        <input
          type="text"
          value={search}
          onChange={(event) =>
            onSearchChange(
              event.target.value
            )
          }
          placeholder="Search department..."
          aria-label="Search departments"
        />


        {search && (

          <button
            type="button"
            className="department-search-clear"
            onClick={() =>
              onSearchChange("")
            }
            aria-label="Clear search"
          >
            ×
          </button>

        )}

      </div>


      {/* =====================================================
          ACTION BUTTONS
          ===================================================== */}

      <div className="department-action-buttons">


        {/* REFRESH */}

        <button
          type="button"
          className="department-refresh-button"
          onClick={onRefresh}
          disabled={loading}
          title="Refresh departments"
          aria-label="Refresh departments"
        >

          <span
            className={
              loading
                ? "department-refresh-icon spinning"
                : "department-refresh-icon"
            }
          >
            ↻
          </span>

        </button>


        {/* ADD DEPARTMENT */}

        <button
          type="button"
          className="department-add-button"
          onClick={onAddDepartment}
          disabled={loading}
        >

          <span className="department-add-icon">
            +
          </span>

          Add Department

        </button>

      </div>

    </div>

  );

}


export default DepartmentActions;