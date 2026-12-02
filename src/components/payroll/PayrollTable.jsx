import React from "react";

import "./PayrollTable.css";


function PayrollTable({
    payroll,
    loading,
    formatCurrency,
    handleMarkAsPaid,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
}) {

    return (

        <div className="payroll-card">

            {/* =====================================================
          CARD HEADER
          ===================================================== */}

            <div className="card-header">

                <div>

                    <h2>
                        Payroll Records
                    </h2>

                    <p>
                        Employee salary and monthly
                        payroll information.
                    </p>

                </div>


                <div className="payroll-filters">

                    <input
                        type="text"
                        placeholder="Search payroll..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />


                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                    >

                        <option value="All">
                            All Status
                        </option>

                        <option value="GENERATED">
                            Generated
                        </option>

                        <option value="PAID">
                            Paid
                        </option>

                    </select>

                </div>

            </div>


            {/* =====================================================
          TABLE
          ===================================================== */}

            <div className="table-wrapper">

                {loading ? (

                    <div className="loading-state">
                        Loading payroll...
                    </div>

                ) : (
                    <table className="payroll-table">

                        <colgroup>
                            <col className="col-id" />
                            <col className="col-employee" />
                            <col className="col-month" />
                            <col className="col-salary" />
                            <col className="col-days" />
                            <col className="col-days" />
                            <col className="col-days" />
                            <col className="col-money" />
                            <col className="col-money" />
                            <col className="col-money" />
                            <col className="col-status" />
                            <col className="col-action" />
                        </colgroup>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>EMPLOYEE</th>
                                <th>MONTH</th>
                                <th>MONTHLY SALARY</th>
                                <th>WORKING DAYS</th>
                                <th>PAID DAYS</th>
                                <th>UNPAID DAYS</th>
                                <th>PER DAY</th>
                                <th>DEDUCTIONS</th>
                                <th>NET SALARY</th>
                                <th>STATUS</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>


                        <tbody>

                            {payroll.map(
                                (record) => (

                                    <tr key={record.id}>

                                        {/* ID */}

                                        <td>
                                            <strong>
                                                {record.id}
                                            </strong>
                                        </td>


                                        {/* EMPLOYEE */}

                                        <td>

                                            <div className="employee-cell">

                                                <div className="employee-avatar">

                                                    {record.employeeName
                                                        ?.charAt(0)
                                                        .toUpperCase()}

                                                </div>


                                                <div>

                                                    <strong>
                                                        {record.employeeName}
                                                    </strong>

                                                    <small>
                                                        EMP-{record.employeeId}
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        {/* MONTH */}

                                        <td>
                                            {record.payrollMonth}
                                        </td>


                                        {/* MONTHLY SALARY */}

                                        <td>
                                            {formatCurrency(
                                                record.monthlySalary
                                            )}
                                        </td>


                                        {/* WORKING DAYS */}

                                        <td>
                                            {record.workingDays}
                                        </td>


                                        {/* PAID DAYS */}

                                        <td>
                                            {record.paidDays}
                                        </td>


                                        {/* UNPAID DAYS */}

                                        <td>
                                            {record.unpaidDays}
                                        </td>


                                        {/* PER DAY */}

                                        <td>
                                            {formatCurrency(
                                                record.perDaySalary
                                            )}
                                        </td>


                                        {/* DEDUCTIONS */}

                                        <td className="deduction-amount">

                                            {formatCurrency(
                                                record.deductions
                                            )}

                                        </td>


                                        {/* NET SALARY */}

                                        <td>

                                            <strong className="net-salary">

                                                {formatCurrency(
                                                    record.netSalary
                                                )}

                                            </strong>

                                        </td>


                                        {/* STATUS */}

                                        <td>

                                            <span
                                                className={`status-badge ${record.status.toLowerCase()}`}
                                            >

                                                <span className="status-dot"></span>

                                                {record.status}

                                            </span>

                                        </td>


                                        {/* ACTION */}

                                        <td>

                                            {record.status ===
                                                "GENERATED" ? (

                                                <button
                                                    className="pay-button"
                                                    onClick={() =>
                                                        handleMarkAsPaid(
                                                            record.id
                                                        )
                                                    }
                                                >
                                                    Mark as Paid
                                                </button>

                                            ) : (

                                                <span className="paid-label">
                                                    Paid
                                                </span>

                                            )}

                                        </td>

                                    </tr>

                                )
                            )}


                            {/* EMPTY STATE */}

                            {payroll.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="12"
                                        className="empty-state"
                                    >
                                        No payroll records found.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}


export default PayrollTable;