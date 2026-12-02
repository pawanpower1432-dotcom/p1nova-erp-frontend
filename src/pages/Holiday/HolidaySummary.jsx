import React from "react";

import "./HolidaySummary.css";


function HolidaySummary({
  totalHolidays,
  nationalCount,
  festivalCount,
  companyCount,
}) {

  return (

    <div className="holiday-summary">

      {/* TOTAL */}

      <div className="holiday-summary-card">

        <span className="holiday-summary-label">
          Total Holidays
        </span>

        <strong>
          {totalHolidays}
        </strong>

        <small>
          Official calendar holidays
        </small>

      </div>


      {/* NATIONAL */}

      <div className="holiday-summary-card">

        <span className="holiday-summary-label">
          National
        </span>

        <strong>
          {nationalCount}
        </strong>

        <small>
          National holidays
        </small>

      </div>


      {/* FESTIVAL */}

      <div className="holiday-summary-card">

        <span className="holiday-summary-label">
          Festival
        </span>

        <strong>
          {festivalCount}
        </strong>

        <small>
          Festival holidays
        </small>

      </div>


      {/* COMPANY */}

      <div className="holiday-summary-card">

        <span className="holiday-summary-label">
          Company
        </span>

        <strong>
          {companyCount}
        </strong>

        <small>
          Company holidays
        </small>

      </div>

    </div>

  );

}


export default HolidaySummary;