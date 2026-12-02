import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL = `${API_BASE_URL}/api/employees`;

const handleResponse = async (response) => {
    if (!response.ok) {
        let message =
            `Request failed with status ${response.status}.`;

        try {
            const contentType =
                response.headers.get("content-type") || "";

            if (contentType.includes("application/json")) {
                const data = await response.json();

                message =
                    data?.message ||
                    data?.error ||
                    message;
            } else {
                const text = await response.text();

                if (text?.trim()) {
                    message = text.trim();
                }
            }
        } catch {
            // Keep default error message
        }

        throw new Error(
            `Status: ${response.status} - ${message}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    const contentType =
        response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return response.json();
    }

    return response.text();
};

const request = async (url, options = {}) => {
    try {
        const response = await apiClient(url, options);

        return await handleResponse(response);
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error(
                "Unable to connect to the server. Please try again."
            );
        }

        throw error;
    }
};

export const getAllEmployees = async () => {
    return request(BASE_URL, {
        method: "GET",
    });
};

export const searchEmployees = async (keyword) => {
    const searchKeyword = String(keyword ?? "").trim();

    if (!searchKeyword) {
        return getAllEmployees();
    }

    return request(
        `${BASE_URL}/search?keyword=${encodeURIComponent(
            searchKeyword
        )}`,
        {
            method: "GET",
        }
    );
};

export const getEmployeesAvailableForTeam = async () => {
    return request(
        `${BASE_URL}/available-for-team`,
        {
            method: "GET",
        }
    );
};

export const getEmployeeById = async (employeeId) => {
    if (
        employeeId === null ||
        employeeId === undefined ||
        employeeId === ""
    ) {
        throw new Error("Employee ID is required.");
    }

    return request(`${BASE_URL}/${employeeId}`, {
        method: "GET",
    });
};

export const createEmployee = async (employeeData) => {
    if (!employeeData) {
        throw new Error("Employee data is required.");
    }

    const payload = {
        name: employeeData.name?.trim(),
        email: employeeData.email?.trim(),
        phone: employeeData.phone?.trim(),
        departmentId: Number(employeeData.departmentId),
        shiftId: Number(employeeData.shiftId),
        designation: employeeData.designation?.trim(),
        salary: Number(employeeData.salary),
    };

    return request(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
};

export const updateEmployee = async (
    employeeId,
    employeeData
) => {
    if (
        employeeId === null ||
        employeeId === undefined ||
        employeeId === ""
    ) {
        throw new Error("Employee ID is required.");
    }

    if (!employeeData) {
        throw new Error("Employee data is required.");
    }

    const payload = {
        name: employeeData.name?.trim(),
        email: employeeData.email?.trim(),
        phone: employeeData.phone?.trim(),
        departmentId: Number(employeeData.departmentId),
        shiftId: Number(employeeData.shiftId),
        designation: employeeData.designation?.trim(),
        salary: Number(employeeData.salary),
    };

    return request(`${BASE_URL}/${employeeId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });
};

export const updateEmployeeStatus = async (
    employeeId,
    status
) => {
    if (
        employeeId === null ||
        employeeId === undefined ||
        employeeId === ""
    ) {
        throw new Error("Employee ID is required.");
    }

    if (!status) {
        throw new Error("Employee status is required.");
    }

    const normalizedStatus = String(status)
        .toUpperCase()
        .trim();

    return request(
        `${BASE_URL}/${employeeId}/status?status=${encodeURIComponent(
            normalizedStatus
        )}`,
        {
            method: "PATCH",
        }
    );
};