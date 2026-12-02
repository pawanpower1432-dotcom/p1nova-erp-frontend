import React, {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    getEmployeesAvailableForTeam,
} from "../../services/employeeService";

import {
    addTeamMember,
    removeTeamMember,
} from "../../services/teamService";

import TeamMembersView from "./TeamMembersView";


/* =========================================================
   TEAM MEMBERS
========================================================= */

function TeamMembers({
    team,
    onClose,
    onTeamUpdated,
    actionLoading = false,
}) {

    /* =========================================================
       STATE
    ========================================================= */

    const [showAddForm, setShowAddForm] =
        useState(false);

    const [employees, setEmployees] =
        useState([]);

    const [selectedEmployeeId, setSelectedEmployeeId] =
        useState("");

    const [addingEmployee, setAddingEmployee] =
        useState(false);

    const [removingEmployeeId, setRemovingEmployeeId] =
        useState(null);

    const [employeesLoading, setEmployeesLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    /* =========================================================
       CURRENT USER ROLE
    ========================================================= */

    const getCurrentRole = useCallback(() => {

        const storedRole =
            localStorage.getItem("role");

        if (storedRole) {

            return storedRole
                .toUpperCase()
                .replace("ROLE_", "")
                .trim();

        }

        const token =
            localStorage.getItem("accessToken");

        if (!token) {
            return "";
        }

        try {

            const tokenParts =
                token.split(".");

            if (tokenParts.length < 2) {
                return "";
            }

            const payload =
                JSON.parse(
                    atob(
                        tokenParts[1]
                            .replace(/-/g, "+")
                            .replace(/_/g, "/")
                    )
                );

            const authorities =
                payload.authorities ||
                payload.roles ||
                payload.role ||
                payload.authority;

            if (Array.isArray(authorities)) {

                const teamLeadAuthority =
                    authorities.find(
                        (authority) =>
                            String(authority)
                                .toUpperCase()
                                .includes("TEAM_LEAD")
                    );

                if (teamLeadAuthority) {
                    return "TEAM_LEAD";
                }

                return String(
                    authorities[0] || ""
                )
                    .toUpperCase()
                    .replace("ROLE_", "")
                    .trim();

            }

            return String(
                authorities || ""
            )
                .toUpperCase()
                .replace("ROLE_", "")
                .trim();

        } catch (err) {

            console.error(
                "Unable to read user role:",
                err
            );

            return "";

        }

    }, []);


    const role =
        getCurrentRole();


    /* =========================================================
       MEMBER MANAGEMENT ACCESS
    ========================================================= */

    const canManageMembers =
        role === "CEO" ||
        role === "MANAGER" ||
        role === "HR" ||
        role === "TEAM_LEAD";


    /* =========================================================
       TEAM MEMBERS
    ========================================================= */

    const members = useMemo(() => {

        return Array.isArray(team?.members)
            ? team.members
            : [];

    }, [team]);


    /* =========================================================
       TEAM ID
    ========================================================= */

    const teamId =
        team?.id ??
        team?.teamId;


    /* =========================================================
       LOAD AVAILABLE EMPLOYEES
    ========================================================= */

    const loadAvailableEmployees =
        useCallback(async () => {

            if (
                !showAddForm ||
                !canManageMembers
            ) {
                return;
            }

            try {

                setEmployeesLoading(true);
                setError("");

                const data =
                    await getEmployeesAvailableForTeam();

                setEmployees(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (err) {

                console.error(
                    "Load available employees error:",
                    err
                );

                setEmployees([]);

                setError(
                    err?.message ||
                    "Unable to load available employees."
                );

            } finally {

                setEmployeesLoading(false);

            }

        }, [
            showAddForm,
            canManageMembers,
        ]);


    /* =========================================================
       LOAD WHEN ADD FORM OPENS
    ========================================================= */

    useEffect(() => {

        if (!showAddForm) {
            return;
        }

        loadAvailableEmployees();

    }, [
        showAddForm,
        loadAvailableEmployees,
    ]);


    /* =========================================================
       OPEN ADD MEMBER FORM
    ========================================================= */

    const handleOpenAddForm = useCallback(() => {

        if (
            actionLoading ||
            addingEmployee ||
            removingEmployeeId !== null
        ) {
            return;
        }

        setError("");
        setSelectedEmployeeId("");
        setEmployees([]);
        setShowAddForm(true);

    }, [
        actionLoading,
        addingEmployee,
        removingEmployeeId,
    ]);


    /* =========================================================
       CLOSE ADD MEMBER FORM
    ========================================================= */

    const handleCloseAddForm = useCallback(() => {

        if (
            addingEmployee ||
            actionLoading
        ) {
            return;
        }

        setSelectedEmployeeId("");
        setShowAddForm(false);
        setEmployees([]);
        setError("");

    }, [
        addingEmployee,
        actionLoading,
    ]);


    /* =========================================================
       ADD MEMBER
    ========================================================= */

    const handleAddMember = useCallback(
        async (event) => {

            event.preventDefault();

            if (!teamId) {

                setError(
                    "Unable to identify the selected team."
                );

                return;
            }

            if (!selectedEmployeeId) {

                setError(
                    "Please select an employee."
                );

                return;
            }

            if (
                addingEmployee ||
                actionLoading ||
                removingEmployeeId !== null
            ) {
                return;
            }

            try {

                setError("");
                setAddingEmployee(true);

                await addTeamMember(
                    teamId,
                    Number(selectedEmployeeId)
                );

                setSelectedEmployeeId("");
                setShowAddForm(false);
                setEmployees([]);

                if (
                    typeof onTeamUpdated ===
                    "function"
                ) {

                    await onTeamUpdated(
                        "Employee added to team successfully."
                    );

                }

            } catch (err) {

                console.error(
                    "Add team member error:",
                    err
                );

                setError(
                    err?.message ||
                    "Unable to add team member."
                );

            } finally {

                setAddingEmployee(false);

            }

        },
        [
            teamId,
            selectedEmployeeId,
            addingEmployee,
            actionLoading,
            removingEmployeeId,
            onTeamUpdated,
        ]
    );


    /* =========================================================
       REMOVE MEMBER
    ========================================================= */

    const handleRemoveMember =
        useCallback(
            async (employee) => {

                const employeeId =
                    employee?.employeeId;

                if (
                    !teamId ||
                    employeeId == null
                ) {

                    setError(
                        "Unable to identify the team member."
                    );

                    return;
                }

                if (
                    removingEmployeeId !== null ||
                    addingEmployee ||
                    actionLoading
                ) {
                    return;
                }

                const confirmed =
                    window.confirm(
                        `Remove ${
                            employee?.employeeName ||
                            "this employee"
                        } from ${
                            team?.teamName ||
                            "this team"
                        }?`
                    );

                if (!confirmed) {
                    return;
                }

                try {

                    setError("");

                    setRemovingEmployeeId(
                        employeeId
                    );

                    await removeTeamMember(
                        teamId,
                        employeeId
                    );

                    if (
                        typeof onTeamUpdated ===
                        "function"
                    ) {

                        await onTeamUpdated(
                            "Employee removed from team successfully."
                        );

                    }

                } catch (err) {

                    console.error(
                        "Remove team member error:",
                        err
                    );

                    setError(
                        err?.message ||
                        "Unable to remove team member."
                    );

                } finally {

                    setRemovingEmployeeId(null);

                }

            },
            [
                teamId,
                team,
                removingEmployeeId,
                addingEmployee,
                actionLoading,
                onTeamUpdated,
            ]
        );


    /* =========================================================
       CLOSE TEAM
    ========================================================= */

    const handleClose = useCallback(() => {

        if (
            removingEmployeeId !== null ||
            addingEmployee ||
            actionLoading
        ) {
            return;
        }

        setError("");
        setShowAddForm(false);
        setSelectedEmployeeId("");
        setEmployees([]);

        if (
            typeof onClose ===
            "function"
        ) {

            onClose();

        }

    }, [
        removingEmployeeId,
        addingEmployee,
        actionLoading,
        onClose,
    ]);


    /* =========================================================
       CLEAR ERROR
    ========================================================= */

    const handleClearError =
        useCallback(() => {

            setError("");

        }, []);


    /* =========================================================
       NO TEAM
    ========================================================= */

    if (!team) {
        return null;
    }


    /* =========================================================
       VIEW
    ========================================================= */

    return (

        <TeamMembersView

            team={team}

            members={members}

            showAddForm={
                showAddForm
            }

            employees={employees}

            selectedEmployeeId={
                selectedEmployeeId
            }

            addingEmployee={
                addingEmployee
            }

            removingEmployeeId={
                removingEmployeeId
            }

            employeesLoading={
                employeesLoading
            }

            actionLoading={
                actionLoading
            }

            error={error}

            canManageMembers={
                canManageMembers
            }

            onOpenAddForm={
                handleOpenAddForm
            }

            onCloseAddForm={
                handleCloseAddForm
            }

            onEmployeeChange={
                setSelectedEmployeeId
            }

            onAddMember={
                handleAddMember
            }

            onRemoveMember={
                handleRemoveMember
            }

            onClose={
                handleClose
            }

            onClearError={
                handleClearError
            }

        />

    );

}


export default TeamMembers;