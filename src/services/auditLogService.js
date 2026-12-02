import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/audit-logs`;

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

export const getAllAuditLogs =
  async () => {
    return request(
      BASE_URL,
      {
        method: "GET",
      }
    );
  };

export const getAuditLogById =
  async (
    auditLogId
  ) => {
    if (!auditLogId) {
      throw new Error(
        "Audit log ID is required."
      );
    }

    return request(
      `${BASE_URL}/${auditLogId}`,
      {
        method: "GET",
      }
    );
  };