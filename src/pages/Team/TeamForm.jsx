import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { createTeam } from "../../services/teamService";
import { getAllEmployees } from "../../services/employeeService";

import "./TeamForm.css";


function TeamForm({
  onClose,
  onTeamCreated,
  actionLoading = false,
}) {

  // =========================================================
  // FORM STATE
  // =========================================================

  const [teamName, setTeamName] =
    useState("");

  const [teamLeadId, setTeamLeadId] =
    useState("");


  // =========================================================
  // EMPLOYEE STATE
  // =========================================================

  const [employees, setEmployees] =
    useState([]);

  const [loadingEmployees, setLoadingEmployees] =
    useState(true);


  // =========================================================
  // ERROR STATE
  // =========================================================

  const [error, setError] =
    useState("");


  // =========================================================
  // SUBMIT STATE
  // =========================================================
  // Prevents duplicate Create Team requests.
  // =========================================================

  const [submitting, setSubmitting] =
    useState(false);


  // =========================================================
  // LOAD EMPLOYEES
  // =========================================================

  useEffect(() => {

    let mounted = true;


    const loadEmployees = async () => {

      try {

        setLoadingEmployees(true);
        setError("");

        const data =
          await getAllEmployees();


        if (!mounted) {
          return;
        }


        setEmployees(
          Array.isArray(data)
            ? data
            : []
        );

      } catch (err) {

        if (!mounted) {
          return;
        }

        console.error(
          "Load employees error:",
          err
        );

        setEmployees([]);

        setError(
          err?.message ||
          "Unable to load employees."
        );

      } finally {

        if (mounted) {
          setLoadingEmployees(false);
        }

      }

    };


    loadEmployees();


    return () => {

      mounted = false;

    };

  }, []);


  // =========================================================
  // TEAM LEAD LIST
  // =========================================================
  // Prefer an explicit role from the employee response.
  // If the employee API does not provide role information,
  // fall back to the designation field.
  // =========================================================

  const teamLeads =
    useMemo(() => {

      return employees.filter(
        (employee) => {

          const employeeRole =
            String(
              employee?.role ||
              employee?.userRole ||
              ""
            )
              .toUpperCase()
              .replace("ROLE_", "")
              .trim();


          const designation =
            String(
              employee?.designation ||
              ""
            ).toUpperCase();


          return (
            employeeRole === "TEAM_LEAD" ||
            designation.includes("TEAM LEAD") ||
            designation.includes("TEAMLEAD")
          );

        }
      );

    }, [employees]);


  // =========================================================
  // FORM SUBMIT
  // =========================================================

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    // Prevent duplicate submission
    if (
      submitting ||
      actionLoading
    ) {

      return;

    }


    setError("");


    // =======================================================
    // VALIDATE TEAM NAME
    // =======================================================

    const trimmedTeamName =
      teamName.trim();


    if (!trimmedTeamName) {

      setError(
        "Team name is required."
      );

      return;

    }


    // =======================================================
    // VALIDATE TEAM LEAD
    // =======================================================

    if (!teamLeadId) {

      setError(
        "Please select a Team Lead."
      );

      return;

    }


    try {

      setSubmitting(true);


      // =====================================================
      // CREATE TEAM
      // =====================================================

      await createTeam(
        trimmedTeamName,
        teamLeadId
      );


      // =====================================================
      // RESET FORM
      // =====================================================

      setTeamName("");
      setTeamLeadId("");


      // =====================================================
      // NOTIFY PARENT
      // =====================================================
      // Parent refreshes the teams and automatically closes
      // the form after the refresh succeeds.
      // =====================================================

      if (
        typeof onTeamCreated ===
        "function"
      ) {

        await onTeamCreated(
          "Team created successfully."
        );

      }

    } catch (err) {

      console.error(
        "Create team error:",
        err
      );

      setError(
        err?.message ||
        "Unable to create team."
      );

    } finally {

      setSubmitting(false);

    }

  };


  // =========================================================
  // CLOSE FORM
  // =========================================================

  const handleClose = () => {

    if (
      submitting ||
      actionLoading
    ) {

      return;

    }

    if (
      typeof onClose ===
      "function"
    ) {

      onClose();

    }

  };


  // =========================================================
  // INPUT CHANGE
  // =========================================================

  const handleTeamNameChange = (
    event
  ) => {

    setTeamName(
      event.target.value
    );

    if (error) {
      setError("");
    }

  };


  // =========================================================
  // TEAM LEAD CHANGE
  // =========================================================

  const handleTeamLeadChange = (
    event
  ) => {

    setTeamLeadId(
      event.target.value
    );

    if (error) {
      setError("");
    }

  };


  // =========================================================
  // BUTTON DISABLED STATE
  // =========================================================

  const formDisabled =
    actionLoading ||
    submitting;

  const submitDisabled =
    formDisabled ||
    loadingEmployees ||
    teamLeads.length === 0;


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="team-form-wrapper">


      {/* =====================================================
          FORM HEADER
      ===================================================== */}

      <div className="team-form-header">

        <div>

          <span className="team-form-eyebrow">
            NEW TEAM
          </span>

          <h2>
            Create Team
          </h2>

          <p>
            Create a team and assign its
            Team Lead.
          </p>

        </div>


        {/* ===================================================
            CLOSE BUTTON
        =================================================== */}

        <button
          type="button"
          className="team-form-close"
          onClick={handleClose}
          disabled={formDisabled}
          aria-label="Close create team form"
        >
          ×
        </button>

      </div>


      {/* =====================================================
          FORM ERROR
      ===================================================== */}

      {error && (

        <div
          className="team-form-error"
          role="alert"
        >

          <span>
            !
          </span>

          <p>
            {error}
          </p>

        </div>

      )}


      {/* =====================================================
          FORM
      ===================================================== */}

      <form
        className="team-form"
        onSubmit={handleSubmit}
        noValidate
      >


        {/* ===================================================
            TEAM NAME
        =================================================== */}

        <div className="team-form-field">

          <label htmlFor="team-name">
            Team Name
          </label>

          <input
            id="team-name"
            name="teamName"
            type="text"
            value={teamName}
            onChange={handleTeamNameChange}
            placeholder="e.g. Development Team"
            autoComplete="off"
            maxLength={100}
            disabled={formDisabled}
          />

        </div>


        {/* ===================================================
            TEAM LEAD
        =================================================== */}

        <div className="team-form-field">

          <label htmlFor="team-lead">
            Team Lead
          </label>

          <select
            id="team-lead"
            name="teamLead"
            value={teamLeadId}
            onChange={handleTeamLeadChange}
            disabled={
              formDisabled ||
              loadingEmployees
            }
          >

            <option value="">

              {loadingEmployees
                ? "Loading Team Leads..."
                : "Select Team Lead"}

            </option>


            {teamLeads.map(
              (employee) => (

                <option
                  key={employee.id}
                  value={employee.id}
                >
                  {employee.name}
                </option>

              )
            )}

          </select>


          {/* ===============================================
              NO TEAM LEADS
          =============================================== */}

          {!loadingEmployees &&
            teamLeads.length === 0 && (

              <small className="team-form-hint">

                No Team Lead employees are
                available.

              </small>

            )}

        </div>


        {/* ===================================================
            FORM ACTIONS
        =================================================== */}

        <div className="team-form-actions">

          {/* =================================================
              CANCEL
          ================================================= */}

          <button
            type="button"
            className="team-form-cancel"
            onClick={handleClose}
            disabled={formDisabled}
          >
            Cancel
          </button>


          {/* =================================================
              CREATE
          ================================================= */}

          <button
            type="submit"
            className="team-form-submit"
            disabled={submitDisabled}
          >

            {submitting
              ? "Creating..."
              : "Create Team"}

          </button>

        </div>

      </form>

    </div>

  );

}


export default TeamForm;