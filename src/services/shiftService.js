import apiClient from "./apiClient";
import { API_BASE_URL } from "./apiConfig";

const BASE_URL = `${API_BASE_URL}/api/shifts`;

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

export const getActiveShifts = async () => {
    return request(`${BASE_URL}/active`, {
        method: "GET",
    });
};