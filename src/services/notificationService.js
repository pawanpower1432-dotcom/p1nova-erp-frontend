import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/notifications`;

const handleResponse = async (response) => {
  const text = await response.text();

  if (!response.ok) {
    let message =
      `Request failed with status ${response.status}`;

    if (text) {
      try {
        const data = JSON.parse(text);

        message =
          data?.message ||
          data?.error ||
          message;
      } catch {
        message = text;
      }
    }

    throw new Error(message);
  }

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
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

export const getEmployeeNotifications =
  async (
    employeeId
  ) => {
    if (!employeeId) {
      throw new Error(
        "Employee ID is required."
      );
    }

    return request(
      `${BASE_URL}/employee/${employeeId}`,
      {
        method: "GET",
      }
    );
  };

export const getUnreadNotifications =
  async (
    employeeId
  ) => {
    if (!employeeId) {
      throw new Error(
        "Employee ID is required."
      );
    }

    return request(
      `${BASE_URL}/employee/${employeeId}/unread`,
      {
        method: "GET",
      }
    );
  };

export const getUnreadCount =
  async (
    employeeId
  ) => {
    if (!employeeId) {
      throw new Error(
        "Employee ID is required."
      );
    }

    return request(
      `${BASE_URL}/employee/${employeeId}/unread-count`,
      {
        method: "GET",
      }
    );
  };

export const markNotificationAsRead =
  async (
    notificationId
  ) => {
    if (!notificationId) {
      throw new Error(
        "Notification ID is required."
      );
    }

    return request(
      `${BASE_URL}/${notificationId}/read`,
      {
        method: "PUT",
      }
    );
  };