import React, {
  useEffect,
  useState,
} from "react";

import "./Leave.css";

import {
  applyLeave,
  getAllLeaves,
  approveLeave,
  rejectLeave,
} from "../../services/leaveService";

import LeaveSummary from "./LeaveSummary";
import LeaveActions from "./LeaveActions";
import LeaveTable from "./LeaveTable";


function Leave() {

  // =========================================================
  // STATE
  // =========================================================

  const [leaves, setLeaves] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [leaveTypeFilter, setLeaveTypeFilter] =
    useState("ALL");


  // =========================================================
  // LOAD LEAVES
  // =========================================================

  useEffect(() => {

    loadLeaves();

  }, []);


  // =========================================================
  // LOAD ALL LEAVES
  // =========================================================

  const loadLeaves = async () => {

    try {

      setLoading(true);

      setError("");

      const data =
        await getAllLeaves();

      setLeaves(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load leaves error:",
        err
      );

      setLeaves([]);

      setError(
        err?.message ||
        "Unable to load leave records."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // APPLY LEAVE
  // =========================================================

  const handleApplyLeave = async (
    leaveData
  ) => {

    try {

      setActionLoading(true);

      setError("");

      setSuccess("");

      await applyLeave(
        leaveData
      );

      setSuccess(
        "Leave application submitted successfully."
      );

      await loadLeaves();

    } catch (err) {

      console.error(
        "Apply leave error:",
        err
      );

      setError(
        err?.message ||
        "Unable to apply leave."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // APPROVE LEAVE
  // =========================================================

  const handleApproveLeave = async (
    leaveId
  ) => {

    try {

      setActionLoading(true);

      setError("");

      setSuccess("");

      await approveLeave(
        leaveId
      );

      setSuccess(
        "Leave approved successfully."
      );

      await loadLeaves();

    } catch (err) {

      console.error(
        "Approve leave error:",
        err
      );

      setError(
        err?.message ||
        "Unable to approve leave."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // REJECT LEAVE
  // =========================================================

  const handleRejectLeave = async (
    leaveId
  ) => {

    try {

      setActionLoading(true);

      setError("");

      setSuccess("");

      await rejectLeave(
        leaveId
      );

      setSuccess(
        "Leave rejected successfully."
      );

      await loadLeaves();

    } catch (err) {

      console.error(
        "Reject leave error:",
        err
      );

      setError(
        err?.message ||
        "Unable to reject leave."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // CLEAR MESSAGES
  // =========================================================

  const clearMessages = () => {

    setError("");

    setSuccess("");

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="leave-page">


      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="page-header">

        <div>

          <h1>
            Leave Management
          </h1>

          <p>
            Apply, review and manage employee
            leave requests.
          </p>

        </div>

      </div>


      {/* =====================================================
          ERROR MESSAGE
          ===================================================== */}

      {error && (

        <div className="error-message">

          {error}

        </div>

      )}


      {/* =====================================================
          SUCCESS MESSAGE
          ===================================================== */}

      {success && (

        <div className="success-message">

          {success}

        </div>

      )}


      {/* =====================================================
          SUMMARY
          ===================================================== */}

      <LeaveSummary
        leaves={leaves}
      />


      {/* =====================================================
          LEAVE ACTIONS / FORM
          ===================================================== */}

      <LeaveActions
        actionLoading={
          actionLoading
        }
        onApplyLeave={
          handleApplyLeave
        }
        onSuccess={
          clearMessages
        }
      />


      {/* =====================================================
          LEAVE TABLE
          ===================================================== */}

      <LeaveTable
        leaves={leaves}

        loading={loading}

        search={search}
        statusFilter={
          statusFilter
        }
        leaveTypeFilter={
          leaveTypeFilter
        }

        onSearchChange={
          setSearch
        }

        onStatusChange={
          setStatusFilter
        }

        onLeaveTypeChange={
          setLeaveTypeFilter
        }

        onApprove={
          handleApproveLeave
        }

        onReject={
          handleRejectLeave
        }

        actionLoading={
          actionLoading
        }

      />

    </div>

  );

}


export default Leave;