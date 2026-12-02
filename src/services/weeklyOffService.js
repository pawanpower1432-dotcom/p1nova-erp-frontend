import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/weekly-off`;

const handleResponse = async (response) => {
  if (response.ok) {
    if (response.status === 204) {
      return null;
    }

    const contentType =
      response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      return response.json();
    }

    return response.text();
  }

  let message =
    `Request failed with status ${response.status}`;

  try {
    const contentType =
      response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const data = await response.json();

      message =
        data?.message ||
        data?.error ||
        data?.detail ||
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

  if (response.status === 401) {
    message =
      "Unauthorized. Please login again.";
  } else if (response.status === 403) {
    message =
      "You do not have permission to perform this action.";
  } else if (response.status === 404) {
    message =
      "Weekly off service was not found.";
  } else if (response.status >= 500) {
    message =
      "Server error. Please try again later.";
  }

  throw new Error(message);
};

const request = async (
  url,
  options = {}
) => {
  try {
    const response =
      await apiClient(
        url,
        options
      );

    return await handleResponse(
      response
    );
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Please try again."
      );
    }

    throw error;
  }
};

export const getWeeklyOff = async (
  weekStartDate
) => {
  if (!weekStartDate) {
    throw new Error(
      "Week start date is required."
    );
  }

  return request(
    `${BASE_URL}?weekStartDate=${encodeURIComponent(
      weekStartDate
    )}`,
    {
      method: "GET",
    }
  );
};

export const generateWeeklyOff = async (
  weekStartDate
) => {
  if (!weekStartDate) {
    throw new Error(
      "Week start date is required."
    );
  }

  return request(
    `${BASE_URL}/generate?weekStartDate=${encodeURIComponent(
      weekStartDate
    )}`,
    {
      method: "POST",
    }
  );
};

export const getEmployeeWeeklyOff = async (
  employeeId,
  weekStartDate
) => {
  if (!employeeId) {
    throw new Error(
      "Employee ID is required."
    );
  }

  if (!weekStartDate) {
    throw new Error(
      "Week start date is required."
    );
  }

  return request(
    `${BASE_URL}/employee/${employeeId}?weekStartDate=${encodeURIComponent(
      weekStartDate
    )}`,
    {
      method: "GET",
    }
  );
};