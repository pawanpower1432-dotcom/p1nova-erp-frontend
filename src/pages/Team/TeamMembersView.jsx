import React from "react";

import "./TeamMembers.css";


/* =========================================================
   TEAM MEMBERS VIEW
========================================================= */

function TeamMembersView({
    team,
    members = [],
    showAddForm = false,
    employees = [],
    selectedEmployeeId = "",
    addingEmployee = false,
    removingEmployeeId = null,
    employeesLoading = false,
    actionLoading = false,
    error = "",
    canManageMembers = false,
    onOpenAddForm,
    onCloseAddForm,
    onEmployeeChange,
    onAddMember,
    onRemoveMember,
    onClose,
    onClearError,
}) {

    /* =========================================================
       SAFE DATA
    ========================================================= */

    const safeMembers =
        Array.isArray(members)
            ? members
            : [];

    const safeEmployees =
        Array.isArray(employees)
            ? employees
            : [];


    /* =========================================================
       BUSY STATE
    ========================================================= */

    const isBusy =
        addingEmployee ||
        removingEmployeeId !== null ||
        actionLoading;


    /* =========================================================
       TEAM INFORMATION
    ========================================================= */

    const teamName =
        team?.teamName ||
        "Team Members";

    const teamLeadName =
        team?.teamLeadName ||
        "Not assigned";


    /* =========================================================
       RENDER
    ========================================================= */

    return (

        <section
            className="team-members-card"
            aria-label="Team members"
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="team-members-header">

                <div className="team-members-heading">

                    <span className="team-members-eyebrow">
                        TEAM DETAILS
                    </span>

                    <h2>
                        {teamName}
                    </h2>

                    <p>
                        Team members and current
                        assignment details.
                    </p>

                </div>


                <div className="team-members-header-actions">

                    <span className="team-members-count">
                        {safeMembers.length}
                    </span>


                    {canManageMembers && (

                        <button
                            type="button"
                            className="team-members-add-button"
                            onClick={onOpenAddForm}
                            disabled={isBusy}
                        >

                            <span
                                className="team-members-add-icon"
                                aria-hidden="true"
                            >
                                +
                            </span>

                            <span>
                                Add Member
                            </span>

                        </button>

                    )}


                    <button
                        type="button"
                        className="team-members-close"
                        onClick={onClose}
                        disabled={isBusy}
                        aria-label="Close team members"
                    >
                        ×
                    </button>

                </div>

            </div>


            {/* =================================================
                ADD MEMBER FORM
            ================================================= */}

            {showAddForm &&
                canManageMembers && (

                    <form
                        className="team-add-member-form"
                        onSubmit={onAddMember}
                    >

                        <div className="team-add-member-content">

                            <div className="team-add-member-info">

                                <span className="team-add-member-label">
                                    ADD TEAM MEMBER
                                </span>

                                <h3>
                                    Select an employee
                                </h3>

                                <p>
                                    Choose an employee to add
                                    to this team.
                                </p>

                            </div>


                            <div className="team-add-member-field">

                                <label htmlFor="team-member-select">
                                    Employee
                                </label>

                                <select
                                    id="team-member-select"
                                    value={selectedEmployeeId}
                                    onChange={(event) =>
                                        onEmployeeChange(
                                            event.target.value
                                        )
                                    }
                                    disabled={
                                        employeesLoading ||
                                        addingEmployee ||
                                        actionLoading
                                    }
                                >

                                    <option value="">
                                        {employeesLoading
                                            ? "Loading employees..."
                                            : "Select employee"}
                                    </option>


                                    {!employeesLoading &&
                                        safeEmployees.map(
                                            (employee) => {

                                                const employeeId =
                                                    employee?.id ??
                                                    employee?.employeeId;

                                                const employeeName =
                                                    employee?.name ??
                                                    employee?.employeeName ??
                                                    "Unknown Employee";

                                                const designation =
                                                    employee?.designation ??
                                                    "";

                                                return (

                                                    <option
                                                        key={employeeId}
                                                        value={employeeId}
                                                    >

                                                        {employeeName}

                                                        {designation
                                                            ? ` — ${designation}`
                                                            : ""}

                                                    </option>

                                                );

                                            }
                                        )}

                                </select>

                            </div>


                            <div className="team-add-member-actions">

                                <button
                                    type="button"
                                    className="team-add-member-cancel"
                                    onClick={onCloseAddForm}
                                    disabled={
                                        addingEmployee ||
                                        actionLoading
                                    }
                                >
                                    Cancel
                                </button>


                                <button
                                    type="submit"
                                    className="team-add-member-submit"
                                    disabled={
                                        !selectedEmployeeId ||
                                        employeesLoading ||
                                        addingEmployee ||
                                        actionLoading
                                    }
                                >

                                    {addingEmployee
                                        ? "Adding..."
                                        : "Add Member"}

                                </button>

                            </div>

                        </div>


                        {!employeesLoading &&
                            safeEmployees.length === 0 && (

                                <div className="team-add-member-empty">

                                    All available employees are
                                    already assigned to this team.

                                </div>

                            )}

                    </form>

                )}


            {/* =================================================
                TEAM LEAD
            ================================================= */}

            <div className="team-lead-box">

                <div className="team-lead-avatar">

                    {teamLeadName
                        .charAt(0)
                        .toUpperCase() ||
                        "T"}

                </div>


                <div className="team-lead-info">

                    <span>
                        TEAM LEAD
                    </span>

                    <strong>
                        {teamLeadName}
                    </strong>

                </div>


                <span className="team-lead-badge">
                    Lead
                </span>

            </div>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div
                    className="team-members-error"
                    role="alert"
                >

                    <span>
                        !
                    </span>

                    <p>
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={onClearError}
                        aria-label="Close error"
                    >
                        ×
                    </button>

                </div>

            )}


            {/* =================================================
                MEMBERS TABLE
            ================================================= */}

            {safeMembers.length > 0 ? (

                <div className="team-members-table-scroll">

                    <table className="team-members-table">

                        <thead>

                            <tr>

                                <th className="member-col-employee">
                                    Employee
                                </th>

                                <th className="member-col-department">
                                    Department
                                </th>

                                <th className="member-col-designation">
                                    Designation
                                </th>

                                <th className="member-col-status">
                                    Status
                                </th>

                                {canManageMembers && (

                                    <th className="member-col-action">
                                        Action
                                    </th>

                                )}

                            </tr>

                        </thead>


                        <tbody>

                            {safeMembers.map(
                                (member) => {

                                    const employeeId =
                                        member?.employeeId;

                                    const employeeName =
                                        member?.employeeName ||
                                        "Unknown Employee";

                                    const isRemoving =
                                        removingEmployeeId ===
                                        employeeId;


                                    return (

                                        <tr
                                            key={employeeId}
                                            className={
                                                isRemoving
                                                    ? "removing"
                                                    : ""
                                            }
                                        >

                                            <td className="member-col-employee">

                                                <div className="member-profile">

                                                    <div className="member-avatar">

                                                        {employeeName
                                                            .charAt(0)
                                                            .toUpperCase()}

                                                    </div>


                                                    <div className="member-info">

                                                        <strong>
                                                            {employeeName}
                                                        </strong>

                                                        <span>
                                                            {member?.email ||
                                                                "No email"}
                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            <td className="member-col-department">

                                                <span className="member-department">

                                                    {member?.departmentName ||
                                                        "Not assigned"}

                                                </span>

                                            </td>


                                            <td className="member-col-designation">

                                                <span className="member-designation">

                                                    {member?.designation ||
                                                        "Not assigned"}

                                                </span>

                                            </td>


                                            <td className="member-col-status">

                                                <span
                                                    className={
                                                        String(
                                                            member?.status ||
                                                            ""
                                                        ).toUpperCase() ===
                                                            "ACTIVE"
                                                            ? "member-status active"
                                                            : "member-status inactive"
                                                    }
                                                >

                                                    <span className="member-status-dot" />

                                                    {member?.status ||
                                                        "Unknown"}

                                                </span>

                                            </td>


                                            {canManageMembers && (

                                                <td className="member-col-action">

                                                    <button
                                                        type="button"
                                                        className="member-remove-button"
                                                        onClick={() =>
                                                            onRemoveMember(
                                                                member
                                                            )
                                                        }
                                                        disabled={
                                                            isRemoving ||
                                                            removingEmployeeId !== null ||
                                                            addingEmployee ||
                                                            actionLoading
                                                        }
                                                    >

                                                        {isRemoving
                                                            ? "Removing..."
                                                            : "Remove"}

                                                    </button>

                                                </td>

                                            )}

                                        </tr>

                                    );

                                }
                            )}

                        </tbody>

                    </table>

                </div>

            ) : (

                <div className="team-members-no-data">

                    <div
                        className="team-members-no-data-icon"
                        aria-hidden="true"
                    >
                        ◌
                    </div>

                    <h3>
                        No team members
                    </h3>

                    <p>
                        This team currently has no
                        employees assigned to it.
                    </p>


                    {canManageMembers && (

                        <button
                            type="button"
                            className="team-members-empty-add-button"
                            onClick={onOpenAddForm}
                            disabled={isBusy}
                        >
                            + Add First Member
                        </button>

                    )}

                </div>

            )}


            {/* =================================================
                FOOTER
            ================================================= */}

            <div className="team-members-footer">

                <span>

                    {safeMembers.length}{" "}

                    {safeMembers.length === 1
                        ? "member"
                        : "members"}

                </span>


                <button
                    type="button"
                    className="team-members-footer-close"
                    onClick={onClose}
                    disabled={isBusy}
                >
                    Close
                </button>

            </div>

        </section>

    );

}

export default TeamMembersView;