import React from "react";

import "./PayrollSummary.css";


function PayrollSummary({
  totalEmployees,
  totalPayroll,
  generatedPayroll,
  paidPayroll,
  formatCurrency,
}) {

  return (

    <div className="payroll-summary">

      <div className="summary-card">

        <span>
          Payroll Records
        </span>

        <strong>
          {totalEmployees}
        </strong>

        <small>
          Total payroll records
        </small>

      </div>


      <div className="summary-card">

        <span>
          Total Payroll
        </span>

        <strong>
          {formatCurrency(totalPayroll)}
        </strong>

        <small>
          Total net salary
        </small>

      </div>


      <div className="summary-card">

        <span>
          Generated
        </span>

        <strong>
          {generatedPayroll}
        </strong>

        <small>
          Awaiting payment
        </small>

      </div>


      <div className="summary-card">

        <span>
          Paid
        </span>

        <strong>
          {paidPayroll}
        </strong>

        <small>
          Payroll paid
        </small>

      </div>

    </div>

  );

}


export default PayrollSummary;