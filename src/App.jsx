import { useState } from "react";

import { configureLiveness } from "./config/amplifyLivenessConfig";

import "./App.css";

/* =========================================================
   DASHBOARD
========================================================= */

import Dashboard from "./pages/Dashboard/Dashboard";

/* =========================================================
   AUTHENTICATION
========================================================= */

import Login from "./auth/Login";
import ChangePassword from "./auth/ChangePassword";
import ResetPassword from "./auth/ResetPassword";

/* =========================================================
   LAYOUT
========================================================= */

import Sidebar from "./components/layout/Sidebar/Sidebar";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";

/* =========================================================
   APPLICATION MODULES
========================================================= */

import Employee from "./components/employee/Employee";
import Department from "./pages/Department/Department";
import Team from "./pages/Team/Team";
import Attendance from "./pages/AttendanceRecords/Attendance";
import WeeklyOff from "./pages/WeeklyOff/WeeklyOff";
import Auth from "./pages/Auth/Auth";
import Payroll from "./components/payroll/Payroll";
import Leave from "./pages/Leave/Leave";
import Holiday from "./pages/Holiday/Holiday";
import SalaryHistory from "./components/salary/SalaryHistory";
import AuditLog from "./pages/AuditLog/AuditLog";
import Notification from "./pages/Notification/Notification";
import Reports from "./pages/Reports/Reports";
import Profile from "./pages/Profile/Profile";



/* =========================================================
   MODULE NAMES
========================================================= */

configureLiveness();

const moduleNames = {
  dashboard: "Dashboard",
  employee: "Employee",
  department: "Department",
  team: "Team",
  attendance: "Attendance",
  "weekly-off": "Weekly Off",
  auth: "Auth",
  payroll: "Payroll",
  leave: "Leave",
  holiday: "Holiday",
  "salary-history": "Salary History",
  "audit-log": "Audit Log",
  notification: "Notification",
  report: "Report",
  profile: "Profile",
};


/* =========================================================
   APP COMPONENT
========================================================= */

function App() {

  /* =======================================================
     APPLICATION STATE
  ======================================================= */

  const [activeModule, setActiveModule] =
    useState("dashboard");

  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  const [isLoggedIn, setIsLoggedIn] =
    useState(
      !!localStorage.getItem("accessToken")
    );

  const [mustChangePassword, setMustChangePassword] =
    useState(
      localStorage.getItem("mustChangePassword") === "true"
    );

  const [changePasswordFromProfile,
    setChangePasswordFromProfile] = useState(false);


  /* =======================================================
     RESET PASSWORD PAGE
  ======================================================= */

  const isResetPasswordPage =
    window.location.pathname === "/reset-password";

  if (isResetPasswordPage) {
    return <ResetPassword />;
  }


  /* =======================================================
     CURRENT EMPLOYEE
  ======================================================= */

  const employeeId =
    localStorage.getItem("employeeId");


  /* =======================================================
     CURRENT MODULE
  ======================================================= */

  const currentModule =
    moduleNames[activeModule] || "Dashboard";


  /* =======================================================
     LOGIN SCREEN
  ======================================================= */

  if (!isLoggedIn) {

    return (
      <Login
        onLogin={(loginData) => {

          setMustChangePassword(
            Boolean(loginData?.mustChangePassword)
          );

          setIsLoggedIn(true);
        }}
      />
    );

  }


  /* =======================================================
     MANDATORY PASSWORD CHANGE
  ======================================================= */

  if (mustChangePassword) {
    return (
      <ChangePassword
        showBackButton={changePasswordFromProfile}
        onBack={() => {
          setChangePasswordFromProfile(false);
          setMustChangePassword(false);
          localStorage.setItem(
            "mustChangePassword",
            "false"
          );
        }}
        onPasswordChanged={() => {
          localStorage.setItem(
            "mustChangePassword",
            "false"
          );

          setMustChangePassword(false);
          setChangePasswordFromProfile(false);
        }}
      />
    );
  }

  /* =======================================================
     MAIN ERP APPLICATION
  ======================================================= */

  return (

    <div className="erp-app">

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <Sidebar
        sidebarOpen={sidebarOpen}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        onClose={() =>
          setSidebarOpen(false)
        }
      />


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main
        className={`main-content ${sidebarOpen ? "" : "expanded"
          }`}
      >

        {/* =================================================
            HEADER
        ================================================= */}
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() =>
            setSidebarOpen((current) => !current)
          }
          currentModule={currentModule}
          onNavigate={setActiveModule}

          onChangePassword={() => {
            setChangePasswordFromProfile(true);
            localStorage.setItem(
              "mustChangePassword",
              "true"
            );

            setMustChangePassword(true);
          }}

          onLogout={() => {

            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("employeeId");
            localStorage.removeItem("role");
            localStorage.removeItem("username");
            localStorage.removeItem("mustChangePassword");

            setMustChangePassword(false);
            setIsLoggedIn(false);
            setActiveModule("dashboard");
          }}
        />

        {/* =================================================
            PAGE CONTENT
        ================================================= */}

        <section className="page-content">


          {/* =================================================
              DASHBOARD
          ================================================= */}

          {activeModule === "dashboard" && (
            <Dashboard
              onNavigate={setActiveModule}
            />
          )}


          {/* =================================================
              EMPLOYEE
          ================================================= */}

          {activeModule === "employee" && (
            <Employee />
          )}


          {/* =================================================
              DEPARTMENT
          ================================================= */}

          {activeModule === "department" && (
            <Department />
          )}


          {/* =================================================
              TEAM
          ================================================= */}

          {activeModule === "team" && (
            <Team />
          )}


          {/* =================================================
              ATTENDANCE
          ================================================= */}

          {activeModule === "attendance" && (
            <Attendance />
          )}


          {/* =================================================
              WEEKLY OFF
          ================================================= */}

          {activeModule === "weekly-off" && (
            <WeeklyOff />
          )}


          {/* =================================================
              AUTH
          ================================================= */}

          {activeModule === "auth" && (
            <Auth />
          )}


          {/* =================================================
              PAYROLL
          ================================================= */}

          {activeModule === "payroll" && (
            <Payroll />
          )}


          {/* =================================================
              LEAVE
          ================================================= */}

          {activeModule === "leave" && (
            <Leave />
          )}


          {/* =================================================
              HOLIDAY
          ================================================= */}

          {activeModule === "holiday" && (
            <Holiday />
          )}


          {/* =================================================
              SALARY HISTORY
          ================================================= */}

          {activeModule === "salary-history" && (
            <SalaryHistory />
          )}


          {/* =================================================
              AUDIT LOG
          ================================================= */}

          {activeModule === "audit-log" && (
            <AuditLog />
          )}


          {/* =================================================
              NOTIFICATION
          ================================================= */}
          
          {activeModule === "notification" && (
            <Notification
              employeeId={employeeId}
            />
          )}


          {/* =================================================
              REPORT
          ================================================= */}

          {activeModule === "report" && (
            <Reports />
          )}


          {/* =================================================
              PROFILE
          ================================================= */}

          {activeModule === "profile" && (
            <Profile />
          )}

        </section>

        <Footer />

      </main>

    </div>
  );
}


export default App;