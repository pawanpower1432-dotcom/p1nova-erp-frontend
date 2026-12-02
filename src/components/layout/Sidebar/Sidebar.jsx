import React from "react";
import "./Sidebar.css";
import logo from "../../../assets/p1nova-logo.png";

const modules = [
  { id: "dashboard", name: "Dashboard", icon: "▦" },
  { id: "employee", name: "Employee", icon: "♙" },
  { id: "department", name: "Department", icon: "▤" },
  { id: "team", name: "Team", icon: "♣" },
  { id: "attendance", name: "Attendance", icon: "✓" },
  { id: "weekly-off", name: "Weekly Off", icon: "◷" },
  { id: "auth", name: "Auth", icon: "⌁" },
  { id: "payroll", name: "Payroll", icon: "₹" },
  { id: "leave", name: "Leave", icon: "◫" },
  { id: "holiday", name: "Holiday", icon: "★" },
  { id: "salary-history", name: "Salary History", icon: "▥" },
  { id: "audit-log", name: "Audit Log", icon: "≡" },
  { id: "notification", name: "Notification", icon: "●" },
  { id: "report", name: "Report", icon: "▤" },
  { id: "profile", name: "Profile", icon: "👤" },
];

function Sidebar({
  sidebarOpen,
  activeModule,
  onModuleChange,
  onClose,
}) {
  return (
    <aside
      className={`sidebar ${
        sidebarOpen ? "open" : "closed"
      }`}
    >

      {/* =================================================
          BRAND
      ================================================= */}

      <div className="sidebar-brand">

        <div className="sidebar-logo-tile">
          <img
            src={logo}
            alt="P1NOVA"
          />
        </div>

        {sidebarOpen && (
          <div className="sidebar-brand-text">
            <h2>P1NOVA ERP</h2>
            <span>Enterprise Management</span>
          </div>
        )}

        {/* MOBILE CLOSE BUTTON */}

        {sidebarOpen && (
          <button
            type="button"
            className="sidebar-close-button"
            onClick={onClose}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <span>×</span>
          </button>
        )}

      </div>


      {/* =================================================
          MENU LABEL
      ================================================= */}

      {sidebarOpen && (
        <div className="sidebar-menu-label">
          MAIN MENU
        </div>
      )}


      {/* =================================================
          MENU
      ================================================= */}

      <nav className="sidebar-menu">

        {modules.map((module) => (

          <button
            key={module.id}
            type="button"
            className={`sidebar-menu-item ${
              activeModule === module.id
                ? "active"
                : ""
            }`}
            onClick={() =>
              onModuleChange(module.id)
            }
          >

            <span className="sidebar-menu-icon">
              {module.icon}
            </span>

            {sidebarOpen && (
              <span className="sidebar-menu-name">
                {module.name}
              </span>
            )}

          </button>

        ))}

      </nav>


      {/* =================================================
          FOOTER
      ================================================= */}

      {sidebarOpen && (
        <div className="sidebar-footer">

          <div className="sidebar-system-status">
            <span className="sidebar-status-dot"></span>

            <span>
              System Operational
            </span>
          </div>

          <small>
            P1NOVA ERP v1.0.0
          </small>

        </div>
      )}

    </aside>
  );
}

export default Sidebar;