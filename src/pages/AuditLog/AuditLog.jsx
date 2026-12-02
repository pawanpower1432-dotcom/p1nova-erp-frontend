import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import "./AuditLog.css";

import {
  getAllAuditLogs,
} from "../../services/auditLogService";

import AuditLogSummary from "./AuditLogSummary";
import AuditLogTable from "./AuditLogTable";
import AuditLogDetails from "./AuditLogDetails";


function AuditLog() {

  // =========================================================
  // STATE
  // =========================================================

  const [auditLogs, setAuditLogs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [actionFilter, setActionFilter] =
    useState("ALL");

  const [moduleFilter, setModuleFilter] =
    useState("ALL");

  const [selectedLog, setSelectedLog] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);


  // =========================================================
  // LOAD AUDIT LOGS
  // =========================================================

  const loadAuditLogs = useCallback(async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getAllAuditLogs();

      setAuditLogs(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load audit logs error:",
        err
      );

      setAuditLogs([]);

      setError(
        err?.message ||
        "Unable to load audit logs."
      );

    } finally {

      setLoading(false);

    }

  }, []);


  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {

    loadAuditLogs();

  }, [loadAuditLogs]);


  // =========================================================
  // FILTER OPTIONS
  // =========================================================

  const actionOptions = useMemo(() => {

    const actions = auditLogs
      .map((log) => log?.action)
      .filter(Boolean);

    return [
      ...new Set(actions),
    ].sort();

  }, [auditLogs]);


  const moduleOptions = useMemo(() => {

    const modules = auditLogs
      .map((log) => log?.module)
      .filter(Boolean);

    return [
      ...new Set(modules),
    ].sort();

  }, [auditLogs]);


  // =========================================================
  // FILTER AUDIT LOGS
  // =========================================================

  const filteredAuditLogs =
    useMemo(() => {

      const searchValue =
        search
          .trim()
          .toLowerCase();

      return auditLogs.filter(
        (log) => {

          const matchesSearch =
            !searchValue ||
            log?.username
              ?.toLowerCase()
              .includes(searchValue) ||
            log?.action
              ?.toLowerCase()
              .includes(searchValue) ||
            log?.module
              ?.toLowerCase()
              .includes(searchValue) ||
            log?.entityName
              ?.toLowerCase()
              .includes(searchValue) ||
            log?.description
              ?.toLowerCase()
              .includes(searchValue) ||
            String(
              log?.entityId ?? ""
            ).includes(searchValue);

          const matchesAction =
            actionFilter === "ALL" ||
            log?.action === actionFilter;

          const matchesModule =
            moduleFilter === "ALL" ||
            log?.module === moduleFilter;

          return (
            matchesSearch &&
            matchesAction &&
            matchesModule
          );

        }
      );

    }, [
      auditLogs,
      search,
      actionFilter,
      moduleFilter,
    ]);


  // =========================================================
  // SUMMARY COUNTS
  // =========================================================

  const totalLogs =
    auditLogs.length;

  const createCount =
    auditLogs.filter(
      (log) =>
        log?.action?.toUpperCase() ===
        "CREATE"
    ).length;

  const updateCount =
    auditLogs.filter(
      (log) =>
        log?.action?.toUpperCase() ===
        "UPDATE"
    ).length;

  const deleteCount =
    auditLogs.filter(
      (log) =>
        log?.action?.toUpperCase() ===
        "DELETE"
    ).length;


  // =========================================================
  // VIEW AUDIT LOG DETAILS
  // =========================================================

  const handleViewDetails = (
    auditLog
  ) => {

    if (!auditLog) {
      return;
    }

    setError("");

    setSelectedLog(
      auditLog
    );

    setShowDetails(true);

  };


  // =========================================================
  // CLOSE DETAILS
  // =========================================================

  const handleCloseDetails = () => {

    setShowDetails(false);

    setSelectedLog(null);

  };


  // =========================================================
  // SEARCH CHANGE
  // =========================================================

  const handleSearchChange = (
    value
  ) => {

    setSearch(value);

  };


  // =========================================================
  // ACTION FILTER CHANGE
  // =========================================================

  const handleActionChange = (
    value
  ) => {

    setActionFilter(value);

  };


  // =========================================================
  // MODULE FILTER CHANGE
  // =========================================================

  const handleModuleChange = (
    value
  ) => {

    setModuleFilter(value);

  };


  // =========================================================
  // CLEAR FILTERS
  // =========================================================

  const handleClearFilters = () => {

    setSearch("");

    setActionFilter("ALL");

    setModuleFilter("ALL");

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="audit-log-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="audit-log-page-header">

        <div className="audit-log-title-section">

          <h1>
            Audit Logs
          </h1>

          <p>
            Monitor and review important
            activities performed across
            the ERP system.
          </p>

        </div>

      </div>


      {/* =====================================================
          ERROR MESSAGE
          ===================================================== */}

      {error && (

        <div className="audit-log-error">

          <span className="audit-log-message-icon">
            !
          </span>

          <div>

            <strong>
              Unable to load audit logs
            </strong>

            <p>
              {error}
            </p>

          </div>

        </div>

      )}


      {/* =====================================================
          SUMMARY
          ===================================================== */}

      <AuditLogSummary
        totalLogs={
          totalLogs
        }

        createCount={
          createCount
        }

        updateCount={
          updateCount
        }

        deleteCount={
          deleteCount
        }
      />


      {/* =====================================================
          AUDIT LOG TABLE
          ===================================================== */}

      <AuditLogTable

        auditLogs={
          filteredAuditLogs
        }

        totalLogs={
          totalLogs
        }

        loading={
          loading
        }

        search={
          search
        }

        actionFilter={
          actionFilter
        }

        moduleFilter={
          moduleFilter
        }

        actionOptions={
          actionOptions
        }

        moduleOptions={
          moduleOptions
        }

        onSearchChange={
          handleSearchChange
        }

        onActionChange={
          handleActionChange
        }

        onModuleChange={
          handleModuleChange
        }

        onClearFilters={
          handleClearFilters
        }

        onViewDetails={
          handleViewDetails
        }

        onRetry={
          loadAuditLogs
        }

      />


      {/* =====================================================
          AUDIT LOG DETAILS
          ===================================================== */}

      {showDetails && selectedLog && (

        <AuditLogDetails

          auditLog={
            selectedLog
          }

          onClose={
            handleCloseDetails
          }

        />

      )}

    </div>

  );

}


export default AuditLog;