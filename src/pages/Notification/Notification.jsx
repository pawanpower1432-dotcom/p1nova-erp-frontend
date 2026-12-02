import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import "./Notification.css";

import {
  getEmployeeNotifications,
  getUnreadNotifications,
  getUnreadCount,
  markNotificationAsRead,
} from "../../services/notificationService";

import NotificationSummary from "./NotificationSummary";
import NotificationTable from "./NotificationTable";
import NotificationDetails from "./NotificationDetails";


function Notification({
  employeeId,
}) {

  // =========================================================
  // STATE
  // =========================================================

  const [notifications, setNotifications] =
    useState([]);

  const [unreadNotifications, setUnreadNotifications] =
    useState([]);

  const [unreadCount, setUnreadCount] =
    useState(0);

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

  const [selectedNotification, setSelectedNotification] =
    useState(null);

  const [showDetails, setShowDetails] =
    useState(false);


  // =========================================================
  // LOAD NOTIFICATIONS
  // =========================================================

  const loadNotifications = useCallback(
    async () => {

      if (!employeeId) {

        setNotifications([]);
        setUnreadNotifications([]);
        setUnreadCount(0);
        setLoading(false);

        setError(
          "Employee information is not available."
        );

        return;
      }


      try {

        setLoading(true);
        setError("");
        setSuccess("");

        const [
          allData,
          unreadData,
          unreadTotal,
        ] = await Promise.all([
          getEmployeeNotifications(
            employeeId
          ),
          getUnreadNotifications(
            employeeId
          ),
          getUnreadCount(
            employeeId
          ),
        ]);


        setNotifications(
          Array.isArray(allData)
            ? allData
            : []
        );


        setUnreadNotifications(
          Array.isArray(unreadData)
            ? unreadData
            : []
        );


        setUnreadCount(
          Number.isFinite(
            Number(unreadTotal)
          )
            ? Number(unreadTotal)
            : 0
        );

      } catch (err) {

        console.error(
          "Load notifications error:",
          err
        );

        setNotifications([]);
        setUnreadNotifications([]);
        setUnreadCount(0);

        setError(
          err?.message ||
          "Unable to load notifications."
        );

      } finally {

        setLoading(false);

      }

    },
    [employeeId]
  );


  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {

    loadNotifications();

  }, [loadNotifications]);


  // =========================================================
  // FILTER NOTIFICATIONS
  // =========================================================

  const filteredNotifications =
    useMemo(() => {

      const searchValue =
        search
          .trim()
          .toLowerCase();


      return notifications.filter(
        (notification) => {

          const matchesSearch =
            !searchValue ||
            String(
              notification?.id ?? ""
            )
              .toLowerCase()
              .includes(searchValue) ||
            notification?.title
              ?.toLowerCase()
              .includes(searchValue) ||
            notification?.message
              ?.toLowerCase()
              .includes(searchValue);


          const isRead =
            Boolean(
              notification?.read
            );


          const matchesStatus =
            statusFilter === "ALL" ||
            (statusFilter === "READ" &&
              isRead) ||
            (statusFilter === "UNREAD" &&
              !isRead);


          return (
            matchesSearch &&
            matchesStatus
          );

        }
      );

    }, [
      notifications,
      search,
      statusFilter,
    ]);


  // =========================================================
  // SUMMARY COUNTS
  // =========================================================

  const totalNotifications =
    notifications.length;

  const unreadNotificationsCount =
    unreadCount;

  const readNotificationsCount =
    Math.max(
      totalNotifications -
        unreadNotificationsCount,
      0
    );


  // =========================================================
  // VIEW NOTIFICATION DETAILS
  // =========================================================

  const handleViewDetails = (
    notification
  ) => {

    if (!notification) {
      return;
    }

    setError("");
    setSuccess("");

    setSelectedNotification(
      notification
    );

    setShowDetails(true);

  };


  // =========================================================
  // CLOSE DETAILS
  // =========================================================

  const handleCloseDetails = () => {

    setShowDetails(false);

    setSelectedNotification(
      null
    );

  };


  // =========================================================
  // MARK NOTIFICATION AS READ
  // =========================================================

  const handleMarkAsRead = async (
    notification
  ) => {

    if (
      !notification ||
      notification.read
    ) {
      return;
    }


    try {

      setActionLoading(true);

      setError("");
      setSuccess("");


      await markNotificationAsRead(
        notification.id
      );


      setNotifications(
        (previous) =>
          previous.map(
            (item) =>
              item.id ===
              notification.id
                ? {
                    ...item,
                    read: true,
                  }
                : item
          )
      );


      setUnreadNotifications(
        (previous) =>
          previous.filter(
            (item) =>
              item.id !==
              notification.id
          )
      );


      setUnreadCount(
        (previous) =>
          Math.max(
            previous - 1,
            0
          )
      );


      setSelectedNotification(
        (previous) =>
          previous &&
          previous.id ===
            notification.id
            ? {
                ...previous,
                read: true,
              }
            : previous
      );


      setSuccess(
        "Notification marked as read."
      );

    } catch (err) {

      console.error(
        "Mark notification as read error:",
        err
      );

      setError(
        err?.message ||
        "Unable to mark notification as read."
      );

    } finally {

      setActionLoading(false);

    }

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
  // STATUS FILTER CHANGE
  // =========================================================

  const handleStatusChange = (
    value
  ) => {

    setStatusFilter(value);

  };


  // =========================================================
  // CLEAR FILTERS
  // =========================================================

  const handleClearFilters = () => {

    setSearch("");

    setStatusFilter("ALL");

  };


  // =========================================================
  // RENDER
  // =========================================================

  return (

    <div className="notification-page">

      {/* =====================================================
          PAGE HEADER
          ===================================================== */}

      <div className="notification-page-header">

        <div className="notification-title-section">

          <h1>
            Notifications
          </h1>

          <p>
            View and manage notifications
            related to your ERP activities.
          </p>

        </div>

      </div>


      {/* =====================================================
          ERROR MESSAGE
          ===================================================== */}

      {error && (

        <div className="notification-error">

          <span className="notification-message-icon">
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

        <div className="notification-success">

          <span className="notification-message-icon">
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

      <NotificationSummary

        totalNotifications={
          totalNotifications
        }

        unreadNotifications={
          unreadNotificationsCount
        }

        readNotifications={
          readNotificationsCount
        }

      />


      {/* =====================================================
          NOTIFICATION TABLE
          ===================================================== */}

      <NotificationTable

        notifications={
          filteredNotifications
        }

        totalNotifications={
          totalNotifications
        }

        unreadCount={
          unreadNotificationsCount
        }

        loading={
          loading
        }

        actionLoading={
          actionLoading
        }

        search={
          search
        }

        statusFilter={
          statusFilter
        }

        onSearchChange={
          handleSearchChange
        }

        onStatusChange={
          handleStatusChange
        }

        onClearFilters={
          handleClearFilters
        }

        onViewDetails={
          handleViewDetails
        }

        onMarkAsRead={
          handleMarkAsRead
        }

        onRetry={
          loadNotifications
        }

      />


      {/* =====================================================
          NOTIFICATION DETAILS
          ===================================================== */}

      {showDetails &&
        selectedNotification && (

          <NotificationDetails

            notification={
              selectedNotification
            }

            loading={
              actionLoading
            }

            onClose={
              handleCloseDetails
            }

            onMarkAsRead={
              handleMarkAsRead
            }

          />

        )}

    </div>

  );

}

export default Notification;