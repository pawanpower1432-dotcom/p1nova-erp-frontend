import React, { useEffect, useCallback, useState } from "react";
import "./Header.css";

import { searchEmployees } from "../../../services/employeeService";

import {
  getUnreadNotifications,
  getUnreadCount,
  markNotificationAsRead,
} from "../../../services/notificationService";

import { getMyProfile,
  getProfilePhotoUrl,
 } from "../../../services/profileService";


const modules = [
  {
    id: "dashboard",
    name: "Dashboard",
    icon: "▦",
  },
  {
    id: "employee",
    name: "Employee",
    icon: "♙",
  },
  {
    id: "department",
    name: "Department",
    icon: "▤",
  },
  {
    id: "team",
    name: "Team",
    icon: "♣",
  },
  {
    id: "attendance",
    name: "Attendance",
    icon: "✓",
  },
  {
    id: "weekly-off",
    name: "Weekly Off",
    icon: "◷",
  },
  {
    id: "auth",
    name: "Auth",
    icon: "⌁",
  },
  {
    id: "payroll",
    name: "Payroll",
    icon: "₹",
  },
  {
    id: "leave",
    name: "Leave",
    icon: "◫",
  },
  {
    id: "holiday",
    name: "Holiday",
    icon: "★",
  },
  {
    id: "salary-history",
    name: "Salary History",
    icon: "▥",
  },
  {
    id: "audit-log",
    name: "Audit Log",
    icon: "≡",
  },
  {
    id: "notification",
    name: "Notification",
    icon: "●",
  },
  {
    id: "report",
    name: "Report",
    icon: "▤",
  },
  {
    id: "profile",
    name: "Profile",
    icon: "👤",
  },
];


function Header({
  sidebarOpen,
  onToggleSidebar,
  currentModule,
  onNavigate,
  onChangePassword,
  onLogout,
}) {

  /* =========================
     SEARCH STATES
     ========================= */

  const [searchText, setSearchText] = useState("");

  const [searchResults, setSearchResults] =
    useState([]);

  const [showSearchResults, setShowSearchResults] =
    useState(false);

  const [searchLoading, setSearchLoading] =
    useState(false);


  /* =========================
     NOTIFICATION STATES
     ========================= */

  const [showNotifications, setShowNotifications] =
    useState(false);

  const [unreadNotifications, setUnreadNotifications] =
    useState([]);

  const [unreadCount, setUnreadCount] =
    useState(0);

  const [notificationLoading, setNotificationLoading] =
    useState(false);


  /* =========================
     PROFILE STATE
     ========================= */

  const [showProfileMenu, setShowProfileMenu] =
    useState(false);

  const [profilePhotoUrl, setProfilePhotoUrl] =
    useState("");


  /* =========================
     USER DETAILS
     ========================= */

  const employeeId =
    localStorage.getItem("employeeId");

  const username =
    localStorage.getItem("username") ||
    "Admin User";

  const role =
    localStorage.getItem("role") ||
    "Administrator";


  /* =========================
     GET USER INITIAL
     ========================= */

  const getInitial = () => {

    if (!username) {
      return "A";
    }

    return username
      .trim()
      .charAt(0)
      .toUpperCase();
  };


  /* =========================
     LOAD NOTIFICATIONS
     ========================= */

  const loadNotifications = useCallback(async () => {

    if (!employeeId) {
      return;
    }

    try {

      setNotificationLoading(true);

      const [notifications, count] =
        await Promise.all([
          getUnreadNotifications(employeeId),
          getUnreadCount(employeeId),
        ]);

      setUnreadNotifications(
        Array.isArray(notifications)
          ? notifications
          : []
      );

      setUnreadCount(
        Number(count) || 0
      );

    } catch (error) {

      console.error(
        "Failed to load notifications:",
        error
      );

    } finally {

      setNotificationLoading(false);
    }
  }, [employeeId]);


  /* =========================
     INITIAL NOTIFICATIONS
     ========================= */

  useEffect(() => {

    loadNotifications();

  }, [employeeId, loadNotifications]);

  /* ================================
     PROFILE PHOTO
     ================================ */

  useEffect(() => {
    const loadHeaderProfilePhoto = async () => {
      try {
        const data = await getMyProfile();

        if (data?.profilePhotoUrl) {
          setProfilePhotoUrl(
            data.profilePhotoUrl
          );
        }
      } catch (error) {
        console.error(
          "Header profile photo error:",
          error
        );
      }
    };

    loadHeaderProfilePhoto();
  }, []);


  /* =========================
     GLOBAL SEARCH
     ========================= */

  useEffect(() => {

    const query =
      searchText.trim();

    if (!query) {

      return;
    }


    const timer =
      setTimeout(async () => {

        try {

          setSearchLoading(true);
          setShowSearchResults(true);


          /* Module search */

          const moduleResults =
            modules
              .filter((module) =>
                module.name
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((module) => ({
                id: `module-${module.id}`,
                type: "module",
                module: module.id,
                title: module.name,
                subtitle: "Module",
              }));


          /* Employee search */

          let employeeResults = [];

          try {

            const employees =
              await searchEmployees(query);


            if (Array.isArray(employees)) {

              employeeResults =
                employees.map((employee) => {

                  const id =
                    employee.employeeId ??
                    employee.id;

                  const firstName =
                    employee.firstName || "";

                  const lastName =
                    employee.lastName || "";

                  const fullName =
                    employee.name ||
                    `${firstName} ${lastName}`.trim() ||
                    `Employee ${id}`;


                  return {
                    id: `employee-${id}`,
                    type: "employee",
                    module: "employee",
                    title: fullName,
                    subtitle:
                      employee.email ||
                      employee.employeeCode ||
                      `Employee ID: ${id}`,
                  };

                });
            }

          } catch (employeeError) {

            console.error(
              "Employee search failed:",
              employeeError
            );

          }


          setSearchResults([
            ...moduleResults,
            ...employeeResults,
          ]);

        } catch (error) {

          console.error(
            "Global search failed:",
            error
          );

          setSearchResults([]);

        } finally {

          setSearchLoading(false);
        }

      }, 300);


    return () => {
      clearTimeout(timer);
    };

  }, [searchText]);


  /* =========================
     SEARCH RESULT CLICK
     ========================= */

  const handleSearchChange = (value) => {
    setSearchText(value);

    if (!value.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleSearchResultClick =
    (result) => {

      setSearchText("");
      setShowSearchResults(false);
      setShowProfileMenu(false);
      setShowNotifications(false);


      if (onNavigate) {
        onNavigate(result.module);
      }
    };


  /* =========================
     NOTIFICATION CLICK
     ========================= */

  const handleNotificationClick =
    async (notification) => {

      try {

        await markNotificationAsRead(
          notification.id
        );


        setUnreadNotifications(
          (current) =>
            current.filter(
              (item) =>
                item.id !== notification.id
            )
        );


        setUnreadCount(
          (current) =>
            Math.max(0, current - 1)
        );


      } catch (error) {

        console.error(
          "Failed to mark notification as read:",
          error
        );

      }
    };


  /* =========================
     VIEW ALL NOTIFICATIONS
     ========================= */

  const handleViewAllNotifications =
    () => {

      setShowNotifications(false);
      setShowProfileMenu(false);
      setSearchText("");
      setShowSearchResults(false);


      if (onNavigate) {
        onNavigate("notification");
      }
    };


  /* =========================
     PROFILE MENU TOGGLE
     ========================= */

  const handleProfileToggle =
    () => {

      setShowNotifications(false);
      setShowSearchResults(false);

      setShowProfileMenu(
        (current) => !current
      );
    };


  /* =========================
     CHANGE PASSWORD
     ========================= */

  const handleChangePassword =
    () => {

      setShowProfileMenu(false);

      if (onChangePassword) {
        onChangePassword();
      }
    };


  /* =========================
     LOGOUT
     ========================= */

  const handleLogout =
    () => {

      setShowProfileMenu(false);

      if (onLogout) {
        onLogout();
      }
    };


  return (
    <header className="header">

      {/* LEFT SIDE */}

      <div className="header-left">

        <button
          type="button"
          className="header-menu-button"
          onClick={onToggleSidebar}
          title={
            sidebarOpen
              ? "Collapse Sidebar"
              : "Expand Sidebar"
          }
        >

          <span></span>
          <span></span>
          <span></span>

        </button>


        <div className="header-page-title">

          <h1>
            {currentModule}
          </h1>

          <span>
            P1NOVA ERP
          </span>

        </div>

      </div>


      {/* RIGHT SIDE */}

      <div className="header-right">

        {/* SEARCH */}

        <div className="header-search-wrapper">

          <div className="header-search">

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >

              <circle
                cx="11"
                cy="11"
                r="7"
              />

              <line
                x1="16.65"
                y1="16.65"
                x2="21"
                y2="21"
              />

            </svg>


            <input
              id="global-search"
              name="globalSearch"
              type="text"
              placeholder="Search..."
              value={searchText}
              onChange={(event) =>
                handleSearchChange(
                  event.target.value
                )
              }
            />


            {searchText && (

              <button
                type="button"
                className="header-search-clear"
                onClick={() => {

                  setSearchText("");
                  setShowSearchResults(false);

                }}
              >
                ×
              </button>

            )}

          </div>


          {showSearchResults && (

            <div className="header-search-results">

              {searchLoading && (

                <div className="header-search-message">
                  Searching...
                </div>

              )}


              {!searchLoading &&
                searchResults.length === 0 && (

                  <div className="header-search-message">
                    No results found
                  </div>

                )}


              {!searchLoading &&
                searchResults.map(
                  (result) => (

                    <button
                      key={result.id}
                      type="button"
                      className="header-search-result"
                      onClick={() =>
                        handleSearchResultClick(
                          result
                        )
                      }
                    >

                      <span className="header-search-result-icon">

                        {result.type === "employee"
                          ? "♙"
                          : "▦"}

                      </span>


                      <span className="header-search-result-content">

                        <strong>
                          {result.title}
                        </strong>

                        <small>
                          {result.subtitle}
                        </small>

                      </span>

                    </button>

                  )
                )}

            </div>

          )}

        </div>


        {/* NOTIFICATION */}

        <div className="header-notification-wrapper">

          <button
            type="button"
            className="header-notification-button"
            onClick={() => {

              setShowProfileMenu(false);

              setShowNotifications(
                (current) => !current
              );

              if (!showNotifications) {
                loadNotifications();
              }

            }}
            title="Notifications"
          >

            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >

              <path
                d="M18 8
                   a6 6 0 0 0-12 0
                   c0 7-3 7-3 9
                   h18c0-2-3-2-3-9"
              />

              <path
                d="M10 21h4"
              />

            </svg>


            {unreadCount > 0 && (

              <span className="header-notification-badge">
                {unreadCount > 99
                  ? "99+"
                  : unreadCount}
              </span>

            )}

          </button>


          {showNotifications && (

            <div className="header-notification-dropdown">

              <div className="header-notification-header">

                <div>

                  <strong>
                    Notifications
                  </strong>

                  <span>
                    {unreadCount} unread
                  </span>

                </div>

              </div>


              <div className="header-notification-list">

                {notificationLoading && (

                  <div className="header-notification-message">
                    Loading notifications...
                  </div>

                )}


                {!notificationLoading &&
                  unreadNotifications.length === 0 && (

                    <div className="header-notification-message">
                      No new notifications
                    </div>

                  )}


                {!notificationLoading &&
                  unreadNotifications.map(
                    (notification) => (

                      <button
                        key={notification.id}
                        type="button"
                        className="header-notification-item"
                        onClick={() =>
                          handleNotificationClick(
                            notification
                          )
                        }
                      >

                        <span className="header-notification-dot">
                        </span>


                        <span className="header-notification-content">

                          <strong>
                            {notification.title ||
                              "Notification"}
                          </strong>

                          <small>
                            {notification.message ||
                              notification.description ||
                              ""}
                          </small>

                        </span>

                      </button>

                    )
                  )}

              </div>


              <button
                type="button"
                className="header-notification-view-all"
                onClick={
                  handleViewAllNotifications
                }
              >
                View All Notifications
              </button>

            </div>

          )}

        </div>

        {/* PROFILE */}

        <div className="header-profile-wrapper">

          <button
            type="button"
            className="header-profile"
            onClick={handleProfileToggle}
          >

            <div className="header-avatar">
              {profilePhotoUrl ? (
                <img
                  src={getProfilePhotoUrl(profilePhotoUrl)}
                  alt="Profile"
                  className="header-avatar-image"
                />
              ) : (
                getInitial()
              )}
            </div>


            <div className="header-user-info">

              <strong>
                {username}
              </strong>

              <span>
                {role}
              </span>

            </div>


            <span
              className={`header-profile-arrow ${showProfileMenu
                ? "open"
                : ""
                }`}
            >
              ⌄
            </span>

          </button>


          {showProfileMenu && (

            <div className="header-profile-dropdown">

              {/* USER INFO */}

              <div className="header-profile-dropdown-user">

                <div className="header-avatar large">
                  {profilePhotoUrl ? (
                    <img
                      src={getProfilePhotoUrl(profilePhotoUrl)}
                      alt="Profile"
                      className="header-avatar-image"
                    />
                  ) : (
                    getInitial()
                  )}
                </div>


                <div>

                  <strong>
                    {username}
                  </strong>

                  <span>
                    {role}
                  </span>

                </div>

              </div>


              <div className="header-profile-divider">
              </div>


              {/* MY PROFILE */}

              <button
                type="button"
                className="header-profile-menu-item"
                onClick={() => {

                  setShowProfileMenu(false);

                  if (onNavigate) {
                    onNavigate("profile");
                  }

                }}
              >

                <span>
                  👤
                </span>

                <span>
                  My Profile
                </span>

              </button>


              {/* NOTIFICATIONS */}

              <button
                type="button"
                className="header-profile-menu-item"
                onClick={() => {

                  setShowProfileMenu(false);

                  if (onNavigate) {
                    onNavigate("notification");
                  }

                }}
              >

                <span>
                  🔔
                </span>

                <span>
                  Notifications
                </span>

              </button>


              {/* CHANGE PASSWORD */}

              <button
                type="button"
                className="header-profile-menu-item"
                onClick={handleChangePassword}
              >

                <span>
                  🔑
                </span>

                <span>
                  Change Password
                </span>

              </button>


              <div className="header-profile-divider">
              </div>


              {/* LOGOUT */}

              <button
                type="button"
                className="header-profile-menu-item logout"
                onClick={handleLogout}
              >

                <span>
                  ↪
                </span>

                <span>
                  Logout
                </span>

              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}


export default Header;