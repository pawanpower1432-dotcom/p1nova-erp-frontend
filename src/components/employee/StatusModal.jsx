import React, { useState } from "react";
import "./StatusModal.css";

function StatusModal({
    employee,
    status,
    actionLoading,
    onClose,
    onConfirm,
    onEditEmployee,
}) {
    const [selectedStatus, setSelectedStatus] = useState(
        status?.toUpperCase() || ""
    );

    if (!employee || !status) {
        return null;
    }

    const currentStatus =
        employee.status?.toUpperCase() || "";

    const statusOptions = [
        {
            value: "ACTIVE",
            label: "Active",
            description: "Employee is active",
            className: "active",
        },
        {
            value: "INACTIVE",
            label: "Inactive",
            description:
                "Employee is temporarily inactive",
            className: "inactive",
        },
        {
            value: "TERMINATED",
            label: "Terminated",
            description:
                "Employee has left the organization",
            className: "terminated",
        },
    ];

    const getButtonLabel = () => {
        if (selectedStatus === "TERMINATED") {
            return "Update to Terminated";
        }

        if (selectedStatus === "INACTIVE") {
            return "Update to Inactive";
        }

        return "Update to Active";
    };

    const handleConfirm = () => {
        if (
            !selectedStatus ||
            selectedStatus === currentStatus ||
            actionLoading
        ) {
            return;
        }

        onConfirm(selectedStatus);
    };

    const handleEdit = () => {
        if (actionLoading) {
            return;
        }

        onClose();

        if (onEditEmployee) {
            onEditEmployee(employee);
        }
    };

    return (
        <div
            className="status-modal-overlay"
            onMouseDown={(event) => {
                if (
                    event.target ===
                    event.currentTarget
                ) {
                    onClose();
                }
            }}
        >
            <div
                className="status-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="status-modal-title"
            >
                {/* =========================
                    HEADER
                ========================== */}

                <div className="status-modal-header">
                    <div>
                        <h2 id="status-modal-title">
                            Update Status
                        </h2>

                        <p>
                            Change status for{" "}
                            <strong>
                                {employee.name}
                            </strong>
                        </p>
                    </div>

                    <button
                        type="button"
                        className="status-modal-close"
                        onClick={onClose}
                        disabled={actionLoading}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                {/* =========================
                    STATUS OPTIONS
                ========================== */}

                <div className="status-options">
                    {statusOptions.map(
                        (option) => {
                            const isSelected =
                                selectedStatus ===
                                option.value;

                            const isCurrent =
                                currentStatus ===
                                option.value;

                            return (
                                <button
                                    key={
                                        option.value
                                    }
                                    type="button"
                                    className={`status-option ${option.className} ${
                                        isSelected
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setSelectedStatus(
                                            option.value
                                        )
                                    }
                                    disabled={
                                        actionLoading
                                    }
                                >
                                    <span className="status-option-radio">
                                        {isSelected
                                            ? "●"
                                            : "○"}
                                    </span>

                                    <span className="status-option-content">
                                        <span className="status-option-title">
                                            {
                                                option.label
                                            }

                                            {isCurrent && (
                                                <span className="current-status">
                                                    CURRENT
                                                </span>
                                            )}
                                        </span>

                                        <span className="status-option-description">
                                            {
                                                option.description
                                            }
                                        </span>
                                    </span>
                                </button>
                            );
                        }
                    )}
                </div>

                {/* =========================
                    EDIT EMPLOYEE
                ========================== */}

                {onEditEmployee && (
                    <button
                        type="button"
                        className="status-edit-card"
                        onClick={handleEdit}
                        disabled={actionLoading}
                    >
                        <span className="status-edit-icon">
                            ✎
                        </span>

                        <span className="status-edit-content">
                            <strong>
                                Edit Employee
                            </strong>

                            <small>
                                Update employee details
                            </small>
                        </span>

                        <span className="status-edit-arrow">
                            ›
                        </span>
                    </button>
                )}

                {/* =========================
                    FOOTER
                ========================== */}

                <div className="status-modal-footer">
                    <button
                        type="button"
                        className="status-modal-cancel"
                        onClick={onClose}
                        disabled={actionLoading}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className={`status-modal-confirm ${
                            selectedStatus ===
                            "TERMINATED"
                                ? "danger"
                                : selectedStatus ===
                                  "INACTIVE"
                                    ? "warning"
                                    : "success"
                        }`}
                        onClick={
                            handleConfirm
                        }
                        disabled={
                            actionLoading ||
                            selectedStatus ===
                                currentStatus
                        }
                    >
                        {actionLoading
                            ? "Updating..."
                            : getButtonLabel()}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default StatusModal;