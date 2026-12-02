import React, {
  useEffect,
  useState,
} from "react";

import "./Attendance.css";

import {
  getAllAttendance,
  checkIn,
  checkOut,
} from "../../services/attendanceService";

import {
  getAllEmployees,
} from "../../services/employeeService";

import AttendanceSummary from "./AttendanceSummary";
import AttendanceActions from "./AttendanceActions";
import AttendanceTable from "./AttendanceTable";


function Attendance() {

  // =========================================================
  // STATE
  // =========================================================

  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All");

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] =
    useState("");


  // =========================================================
  // LOAD DATA
  // =========================================================

  useEffect(() => {

    loadAttendance();
    loadEmployees();

  }, []);


  // =========================================================
  // LOAD ATTENDANCE
  // =========================================================

  const loadAttendance = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getAllAttendance();

      setAttendance(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load attendance error:",
        err
      );

      setError(
        err.message ||
        "Unable to load attendance"
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // LOAD EMPLOYEES
  // =========================================================

  const loadEmployees = async () => {

    try {

      const data =
        await getAllEmployees();

      setEmployees(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load employees error:",
        err
      );

    }

  };


  // =========================================================
  // SUMMARY
  // =========================================================

  const totalRecords =
    attendance.length;


  const presentCount =
    attendance.filter(
      (record) =>
        record.status === "PRESENT"
    ).length;


  const halfDayCount =
    attendance.filter(
      (record) =>
        record.status === "HALF_DAY"
    ).length;


  const weekOffCount =
    attendance.filter(
      (record) =>
        record.status === "WEEK_OFF"
    ).length;


  // =========================================================
  // EMPLOYEE NAME
  // =========================================================

  const getEmployeeName = (
    employeeId
  ) => {

    const employee =
      employees.find(
        (item) =>
          Number(item.id) ===
          Number(employeeId)
      );

    return (
      employee?.name ||
      `Employee ${employeeId}`
    );

  };


  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDate = (
    date
  ) => {

    if (!date) {
      return "—";
    }

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    ).format(
      new Date(`${date}T00:00:00`)
    );

  };


  // =========================================================
  // FORMAT DATE TIME
  // =========================================================

  const formatDateTime = (
    value
  ) => {

    if (!value) {
      return "—";
    }

    return new Intl.DateTimeFormat(
      "en-IN",
      {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }
    ).format(
      new Date(value)
    );

  };


  // =========================================================
  // FORMAT WORKING HOURS
  // =========================================================

  const formatWorkingHours = (
    hours
  ) => {

    if (
      hours === null ||
      hours === undefined
    ) {
      return "—";
    }

    return `${Number(hours).toFixed(2)} hrs`;

  };


  // =========================================================
  // CHECK IN
  // =========================================================

  const handleCheckIn = async (
    employeeId,
    latitude,
    longitude,
    capturedFace
  ) => {

    try {

      setActionLoading(true);

      setError("");
      setSuccess("");

      /*
       * Attendance check-in now receives:
       *
       * employeeId
       * latitude
       * longitude
       * capturedFace
       *
       * capturedFace is kept in the flow for
       * the upcoming face verification/liveness
       * integration.
       */
      await checkIn(
        employeeId,
        latitude,
        longitude,
        capturedFace
      );

      setSuccess(
        "Attendance checked in successfully."
      );

      await loadAttendance();

    } catch (err) {

      console.error(
        "Check-in error:",
        err
      );

      setError(
        err.message ||
        "Unable to check in"
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // CHECK OUT
  // =========================================================

  const handleCheckOut = async (
    employeeId
  ) => {

    try {

      setActionLoading(true);

      setError("");
      setSuccess("");

      await checkOut(
        employeeId
      );

      setSuccess(
        "Attendance checked out successfully."
      );

      await loadAttendance();

    } catch (err) {

      console.error(
        "Check-out error:",
        err
      );

      setError(
        err.message ||
        "Unable to check out"
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="attendance-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <div>

          <h1>
            Attendance Management
          </h1>

          <p>
            Monitor employee attendance,
            check-in, check-out and working hours.
          </p>

        </div>

      </div>


      {/* =====================================================
          ERROR
          ===================================================== */}

      {error && (

        <div className="error-message">
          {error}
        </div>

      )}


      {/* =====================================================
          SUCCESS
          ===================================================== */}

      {success && (

        <div className="success-message">
          {success}
        </div>

      )}


      {/* =====================================================
          SUMMARY COMPONENT
          ===================================================== */}

      <AttendanceSummary
        totalRecords={totalRecords}
        presentCount={presentCount}
        halfDayCount={halfDayCount}
        weekOffCount={weekOffCount}
      />


      {/* =====================================================
          ATTENDANCE ACTIONS COMPONENT
          ===================================================== */}

      <AttendanceActions
        employees={employees}
        attendance={attendance}
        actionLoading={actionLoading}
        onCheckIn={handleCheckIn}
        onCheckOut={handleCheckOut}
      />


      {/* =====================================================
          ATTENDANCE TABLE COMPONENT
          ===================================================== */}

      <AttendanceTable
        attendance={attendance}
        loading={loading}

        search={search}
        statusFilter={statusFilter}

        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}

        getEmployeeName={getEmployeeName}

        formatDate={formatDate}
        formatDateTime={formatDateTime}
        formatWorkingHours={
          formatWorkingHours
        }

        onCheckOut={handleCheckOut}
        actionLoading={actionLoading}
      />

    </div>

  );

}

export default Attendance;