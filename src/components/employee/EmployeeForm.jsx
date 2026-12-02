import React, { useEffect, useState } from "react";
import "./EmployeeForm.css";

import { getAllDepartments } from "../../services/departmentService";
import { getActiveShifts } from "../../services/shiftService";

function EmployeeForm({
    employee,
    actionLoading,
    onClose,
    onSubmit,
}) {
    const isEditing = Boolean(employee);

    const [departments, setDepartments] = useState([]);
    const [loadingDepartments, setLoadingDepartments] =
        useState(true);
    const [departmentError, setDepartmentError] =
        useState("");

    const [shifts, setShifts] = useState([]);
    const [loadingShifts, setLoadingShifts] =
        useState(true);
    const [shiftError, setShiftError] =
        useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        departmentId: "",
        shiftId: "",
        designation: "",
        salary: "",
    });

    useEffect(() => {
        if (!employee) {
            setFormData({
                name: "",
                email: "",
                phone: "",
                departmentId: "",
                shiftId: "",
                designation: "",
                salary: "",
            });

            return;
        }

        setFormData({
            name: employee.name || "",
            email: employee.email || "",
            phone: employee.phone || "",
            departmentId: employee.departmentId || "",
            shiftId: employee.shiftId || "",
            designation: employee.designation || "",
            salary:
                employee.salary !== null &&
                employee.salary !== undefined
                    ? employee.salary
                    : "",
        });
    }, [employee]);

    useEffect(() => {
        const loadDepartments = async () => {
            try {
                setLoadingDepartments(true);
                setDepartmentError("");

                const data = await getAllDepartments();

                setDepartments(
                    Array.isArray(data) ? data : []
                );
            } catch (err) {
                console.error(
                    "Load departments error:",
                    err
                );

                setDepartments([]);

                setDepartmentError(
                    err?.message ||
                    "Unable to load departments."
                );
            } finally {
                setLoadingDepartments(false);
            }
        };

        loadDepartments();
    }, []);

    useEffect(() => {
        const loadShifts = async () => {
            try {
                setLoadingShifts(true);
                setShiftError("");

                const data = await getActiveShifts();

                setShifts(
                    Array.isArray(data) ? data : []
                );
            } catch (err) {
                console.error(
                    "Load shifts error:",
                    err
                );

                setShifts([]);

                setShiftError(
                    err?.message ||
                    "Unable to load shifts."
                );
            } finally {
                setLoadingShifts(false);
            }
        };

        loadShifts();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            departmentId: formData.departmentId,
            shiftId: formData.shiftId,
            designation: formData.designation.trim(),
            salary: formData.salary,
        });
    };

    return (
        <div
            className="employee-form-overlay"
            onMouseDown={(event) => {
                if (
                    event.target === event.currentTarget
                ) {
                    onClose();
                }
            }}
        >
            <div
                className="employee-form-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="employee-form-title"
            >
                {/* =========================
                    Header
                    ========================= */}

                <div className="employee-form-header">
                    <div>
                        <h2 id="employee-form-title">
                            {isEditing
                                ? "Edit Employee"
                                : "Add Employee"}
                        </h2>

                        <p>
                            {isEditing
                                ? "Update employee information."
                                : "Create a new employee profile."}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="employee-form-close"
                        onClick={onClose}
                        disabled={actionLoading}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                {/* =========================
                    Form
                    ========================= */}

                <form
                    className="employee-form"
                    onSubmit={handleSubmit}
                >
                    <div className="employee-form-grid">

                        <div className="employee-form-field">
                            <label htmlFor="employee-name">
                                Name
                            </label>

                            <input
                                id="employee-name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter employee name"
                                required
                            />
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-email">
                                Email
                            </label>

                            <input
                                id="employee-email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                            />
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-phone">
                                Phone
                            </label>

                            <input
                                id="employee-phone"
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="10 digit phone number"
                                maxLength="10"
                                pattern="[0-9]{10}"
                                inputMode="numeric"
                                required
                            />
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-department">
                                Department
                            </label>

                            <select
                                id="employee-department"
                                name="departmentId"
                                value={
                                    formData.departmentId
                                }
                                onChange={handleChange}
                                required
                                disabled={
                                    loadingDepartments ||
                                    Boolean(departmentError)
                                }
                            >
                                <option value="">
                                    {loadingDepartments
                                        ? "Loading departments..."
                                        : "Select department"}
                                </option>

                                {departments.map(
                                    (department) => (
                                        <option
                                            key={
                                                department.id
                                            }
                                            value={
                                                department.id
                                            }
                                        >
                                            {
                                                department.departmentName
                                            }
                                        </option>
                                    )
                                )}
                            </select>

                            {departmentError && (
                                <small className="employee-form-error">
                                    {departmentError}
                                </small>
                            )}
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-shift">
                                Shift
                            </label>

                            <select
                                id="employee-shift"
                                name="shiftId"
                                value={formData.shiftId}
                                onChange={handleChange}
                                required
                                disabled={
                                    loadingShifts ||
                                    Boolean(shiftError)
                                }
                            >
                                <option value="">
                                    {loadingShifts
                                        ? "Loading shifts..."
                                        : "Select shift"}
                                </option>

                                {shifts.map((shift) => (
                                    <option
                                        key={shift.id}
                                        value={shift.id}
                                    >
                                        {shift.name} (
                                        {shift.startTime?.slice(0, 5)}
                                        {" - "}
                                        {shift.endTime?.slice(0, 5)}
                                        )
                                    </option>
                                ))}
                            </select>

                            {shiftError && (
                                <small className="employee-form-error">
                                    {shiftError}
                                </small>
                            )}
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-designation">
                                Designation
                            </label>

                            <input
                                id="employee-designation"
                                name="designation"
                                type="text"
                                value={
                                    formData.designation
                                }
                                onChange={handleChange}
                                placeholder="Enter designation"
                                required
                            />
                        </div>

                        <div className="employee-form-field">
                            <label htmlFor="employee-salary">
                                Salary
                            </label>

                            <input
                                id="employee-salary"
                                name="salary"
                                type="number"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="Enter salary"
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                    </div>

                    {/* =========================
                        Actions
                        ========================= */}

                    <div className="employee-form-actions">
                        <button
                            type="button"
                            className="employee-form-cancel"
                            onClick={onClose}
                            disabled={actionLoading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="employee-form-submit"
                            disabled={
                                actionLoading ||
                                loadingDepartments ||
                                loadingShifts ||
                                Boolean(departmentError) ||
                                Boolean(shiftError)
                            }
                        >
                            {actionLoading
                                ? "Saving..."
                                : isEditing
                                    ? "Update Employee"
                                    : "Create Employee"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EmployeeForm;