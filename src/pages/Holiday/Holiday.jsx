import React, {
  useEffect,
  useState,
} from "react";

import "./Holiday.css";

import {
  getAllHolidays,
  createHoliday,
  updateHoliday,
  deleteHoliday,
} from "../../services/holidayService";

import HolidaySummary from "./HolidaySummary";
import HolidayForm from "./HolidayForm";
import HolidayTable from "./HolidayTable";


function Holiday() {

  // =========================================================
  // STATE
  // =========================================================

  const [holidays, setHolidays] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] =
    useState("ALL");

  const [showForm, setShowForm] =
    useState(false);

  const [editingHoliday, setEditingHoliday] =
    useState(null);


  // =========================================================
  // LOAD HOLIDAYS
  // =========================================================

  useEffect(() => {

    loadHolidays();

  }, []);


  const loadHolidays = async () => {

    try {

      setLoading(true);
      setError("");

      const data =
        await getAllHolidays();

      setHolidays(
        Array.isArray(data)
          ? data
          : []
      );

    } catch (err) {

      console.error(
        "Load holidays error:",
        err
      );

      setHolidays([]);

      setError(
        err?.message ||
        "Unable to load holidays."
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================================================
  // CREATE / UPDATE HOLIDAY
  // =========================================================

  const handleSubmit = async (
    holidayData
  ) => {

    try {

      setActionLoading(true);

      setError("");
      setSuccess("");

      if (editingHoliday) {

        await updateHoliday(
          editingHoliday.id,
          holidayData
        );

        setSuccess(
          "Holiday updated successfully."
        );

      } else {

        await createHoliday(
          holidayData
        );

        setSuccess(
          "Holiday created successfully."
        );

      }

      setShowForm(false);
      setEditingHoliday(null);

      await loadHolidays();

    } catch (err) {

      console.error(
        "Save holiday error:",
        err
      );

      setError(
        err?.message ||
        "Unable to save holiday."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // EDIT HOLIDAY
  // =========================================================

  const handleEdit = (
    holiday
  ) => {

    setError("");
    setSuccess("");

    setEditingHoliday(
      holiday
    );

    setShowForm(true);

  };


  // =========================================================
  // DELETE HOLIDAY
  // =========================================================

  const handleDelete = async (
    holiday
  ) => {

    const confirmed =
      window.confirm(
        `Are you sure you want to delete "${holiday.name}"?`
      );

    if (!confirmed) {
      return;
    }

    try {

      setActionLoading(true);

      setError("");
      setSuccess("");

      await deleteHoliday(
        holiday.id
      );

      setSuccess(
        "Holiday deleted successfully."
      );

      await loadHolidays();

    } catch (err) {

      console.error(
        "Delete holiday error:",
        err
      );

      setError(
        err?.message ||
        "Unable to delete holiday."
      );

    } finally {

      setActionLoading(false);

    }

  };


  // =========================================================
  // OPEN CREATE FORM
  // =========================================================

  const handleAddHoliday = () => {

    setError("");
    setSuccess("");

    setEditingHoliday(null);

    setShowForm(true);

  };


  // =========================================================
  // CLOSE FORM
  // =========================================================

  const handleCloseForm = () => {

    if (actionLoading) {
      return;
    }

    setShowForm(false);

    setEditingHoliday(null);

  };


  // =========================================================
  // FILTER HOLIDAYS
  // =========================================================

  const filteredHolidays =
    holidays.filter(
      (holiday) => {

        const searchValue =
          search
            .trim()
            .toLowerCase();

        const matchesSearch =
          !searchValue ||
          holiday.name
            ?.toLowerCase()
            .includes(searchValue) ||
          holiday.description
            ?.toLowerCase()
            .includes(searchValue);

        const matchesType =
          typeFilter === "ALL" ||
          holiday.type === typeFilter;

        return (
          matchesSearch &&
          matchesType
        );

      }
    );


  // =========================================================
  // SUMMARY
  // =========================================================

  const totalHolidays =
    holidays.length;

  const nationalCount =
    holidays.filter(
      (holiday) =>
        holiday.type === "NATIONAL"
    ).length;

  const festivalCount =
    holidays.filter(
      (holiday) =>
        holiday.type === "FESTIVAL"
    ).length;

  const companyCount =
    holidays.filter(
      (holiday) =>
        holiday.type === "COMPANY"
    ).length;


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="holiday-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="holiday-page-header">

        <div className="holiday-title-section">

          <h1>
            Holiday Management
          </h1>

          <p>
            Manage company holidays and
            maintain the official holiday calendar.
          </p>

        </div>


        <button
          type="button"
          className="holiday-add-button"
          onClick={handleAddHoliday}
          disabled={actionLoading}
        >
          + Add Holiday
        </button>

      </div>


      {/* =====================================================
          ERROR MESSAGE
          ===================================================== */}

      {error && (

        <div className="holiday-error">

          <span className="holiday-message-icon">
            !
          </span>

          <div>

            <strong>
              Unable to complete request
            </strong>

            <p>
              {error}
            </p>

          </div>

        </div>

      )}


      {/* =====================================================
          SUCCESS MESSAGE
          ===================================================== */}

      {success && (

        <div className="holiday-success">

          <span className="holiday-message-icon">
            ✓
          </span>

          <p>
            {success}
          </p>

        </div>

      )}


      {/* =====================================================
          SUMMARY
          ===================================================== */}

      <HolidaySummary
        totalHolidays={
          totalHolidays
        }
        nationalCount={
          nationalCount
        }
        festivalCount={
          festivalCount
        }
        companyCount={
          companyCount
        }
      />


      {/* =====================================================
          HOLIDAY TABLE
          ===================================================== */}

      <HolidayTable
        holidays={
          filteredHolidays
        }

        totalHolidays={
          totalHolidays
        }

        loading={
          loading
        }

        search={
          search
        }

        typeFilter={
          typeFilter
        }

        actionLoading={
          actionLoading
        }

        onSearchChange={
          setSearch
        }

        onTypeChange={
          setTypeFilter
        }

        onAddHoliday={
          handleAddHoliday
        }

        onEdit={
          handleEdit
        }

        onDelete={
          handleDelete
        }
      />


      {/* =====================================================
          HOLIDAY FORM
          ===================================================== */}

      {showForm && (

        <HolidayForm
          holiday={
            editingHoliday
          }

          loading={
            actionLoading
          }

          onSubmit={
            handleSubmit
          }

          onClose={
            handleCloseForm
          }
        />

      )}

    </div>

  );

}


export default Holiday;