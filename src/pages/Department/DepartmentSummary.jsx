import React from "react";

import "./DepartmentSummary.css";


function DepartmentSummary({
  totalDepartments,
  searchResults,
}) {

  return (

    <div className="department-summary">


      {/* =====================================================
          TOTAL DEPARTMENTS
          ===================================================== */}

      <div className="department-summary-card">

        <span>
          Total Departments
        </span>

        <strong>
          {totalDepartments}
        </strong>

      </div>


      {/* =====================================================
          SEARCH RESULTS
          ===================================================== */}

      <div className="department-summary-card">

        <span>
          Search Results
        </span>

        <strong>
          {searchResults}
        </strong>

      </div>

    </div>

  );

}


export default DepartmentSummary;