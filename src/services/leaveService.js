import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/leaves`;

const handleResponse = async (response) => {
  const text = await response.text();

  if (!response.ok) {
    let message =
      `Request failed with status ${ response.status } `;

    if (text) {
      try {
        const data = JSON.parse(text);

        if (data?.message) {
          message = data.message;
        } else if (data?.error) {
          message = data.error;
        }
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

export const applyLeave = async (
  leaveData
) => {
  if (!leaveData) {
    throw new Error(
      "Leave data is required."
    );
  }

  const {
    employeeId,
    leaveType,
    startDate,
    endDate,
    reason,
  } = leaveData;

  if (!employeeId) {
    throw new Error(
      "Employee ID is required."
    );
  }

  if (!leaveType) {
    throw new Error(
      "Leave type is required."
    );
  }

  if (!startDate) {
    throw new Error(
      "Start date is required."
    );
  }

  if (!endDate) {
    throw new Error(
      "End date is required."
    );
  }

  if (!reason?.trim()) {
    throw new Error(
      "Leave reason is required."
    );
  }

  return request(
    BASE_URL,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        employeeId:
          Number(employeeId),

        leaveType,

        startDate,

        endDate,

        reason:
          reason.trim(),
      }),
    }
  );
};

export const getAllLeaves =
  async () => {
    return request(
      BASE_URL,
      {
        method: "GET",
      }
    );
  };

export const getLeaveById =
  async (
    leaveId
  ) => {
    if (!leaveId) {
      throw new Error(
        "Leave ID is required."
      );
    }

    return request(
      `${ BASE_URL }/${leaveId}`,
{
  method: "GET",
      }
    );
  };

export const getEmployeeLeaves =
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

export const approveLeave =
  async (
    leaveId
  ) => {
    if (!leaveId) {
      throw new Error(
        "Leave ID is required."
      );
    }

    return request(
      `${BASE_URL}/${leaveId}/approve`,
      {
        method: "PUT",
      }
    );
  };

export const rejectLeave =
  async (
    leaveId
  ) => {
    if (!leaveId) {
      throw new Error(
        "Leave ID is required."
      );
    }

    return request(
      `${BASE_URL}/${leaveId}/reject`,
      {
        method: "PUT",
      }
    );
  };