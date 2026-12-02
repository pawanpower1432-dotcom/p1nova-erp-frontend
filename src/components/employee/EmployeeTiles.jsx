import React from "react";
import "./EmployeeTiles.css";

function EmployeeTiles({ employees = [] }) {
    const now = new Date();

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        (employee) => employee.status === "ACTIVE"
    ).length;

    const inactiveEmployees = employees.filter(
        (employee) => employee.status === "INACTIVE"
    ).length;

    const newThisMonth = employees.filter((employee) => {
        if (!employee.createdAt) return false;

        const createdDate = new Date(employee.createdAt);

        return (
            createdDate.getMonth() === now.getMonth() &&
            createdDate.getFullYear() === now.getFullYear()
        );
    }).length;

    const tiles = [
        {
            key: "total",
            label: "TOTAL EMPLOYEES",
            value: totalEmployees,
            description: "All employees",
        },
        {
            key: "active",
            label: "ACTIVE EMPLOYEES",
            value: activeEmployees,
            description: "Currently active",
        },
        {
            key: "inactive",
            label: "INACTIVE EMPLOYEES",
            value: inactiveEmployees,
            description: "Currently inactive",
        },
        {
            key: "new",
            label: "NEW THIS MONTH",
            value: newThisMonth,
            description: "Joined this month",
        },
    ];

    return (
        <div className="employee-tiles">
            {tiles.map((tile) => (
                <div
                    className="employee-tile"
                    key={tile.key}
                >
                    <div
                        className={`employee-tile-icon ${tile.key}`}
                    >
                        {tile.key === "total" && (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <rect
                                    x="3"
                                    y="4"
                                    width="18"
                                    height="16"
                                    rx="2"
                                />
                                <path d="M8 4V2h8v2" />
                                <path d="M8 10h8M8 14h5" />
                            </svg>
                        )}

                        {tile.key === "active" && (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="9"
                                />
                                <path d="m8 12 2.5 2.5L16 9" />
                            </svg>
                        )}

                        {tile.key === "inactive" && (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <circle
                                    cx="12"
                                    cy="12"
                                    r="9"
                                />
                                <path d="M8 12h8" />
                            </svg>
                        )}

                        {tile.key === "new" && (
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            >
                                <path d="M12 3v18M3 12h18" />
                            </svg>
                        )}
                    </div>

                    <div className="employee-tile-content">
                        <span className="employee-tile-label">
                            {tile.label}
                        </span>

                        <strong className="employee-tile-value">
                            {tile.value}
                        </strong>

                        <span className="employee-tile-description">
                            {tile.description}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default EmployeeTiles;