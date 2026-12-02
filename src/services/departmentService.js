import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/departments`;

const handleResponse = async (response) => {
  const text = await response.text();

  if (!response.ok) {
    let message = text;

    try {
      const data = JSON.parse(text);

      if (data?.message) {
        message = data.message;
      } else if (data?.error) {
        message = data.error;
      }
    } catch {
      // Plain text response
    }

    throw new Error(
      message || `Status: ${response.status}`
    );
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

    return handleResponse(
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

export const getAllDepartments =
  async () => {
    return request(
      BASE_URL,
      {
        method: "GET",
      }
    );
  };

export const getDepartmentById =
  async (
    departmentId
  ) => {
    if (!departmentId) {
      throw new Error(
        "Department ID is required."
      );
    }

    return request(
      `${BASE_URL}/${departmentId}`,
      {
        method: "GET",
      }
    );
  };

export const createDepartment =
  async (
    departmentData
  ) => {
    if (
      !departmentData?.departmentName?.trim()
    ) {
      throw new Error(
        "Department name is required."
      );
    }

    if (
      !departmentData?.departmentCode?.trim()
    ) {
      throw new Error(
        "Department code is required."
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
          departmentName:
            departmentData
              .departmentName
              .trim(),

          departmentCode:
            departmentData
              .departmentCode
              .trim()
              .toUpperCase(),
        }),
      }
    );
  };

export const updateDepartment =
  async (
    departmentId,
    departmentData
  ) => {
    if (!departmentId) {
      throw new Error(
        "Department ID is required."
      );
    }

    if (
      !departmentData?.departmentName?.trim()
    ) {
      throw new Error(
        "Department name is required."
      );
    }

    if (
      !departmentData?.departmentCode?.trim()
    ) {
      throw new Error(
        "Department code is required."
      );
    }

    return request(
      `${BASE_URL}/${departmentId}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          departmentName:
            departmentData
              .departmentName
              .trim(),

          departmentCode:
            departmentData
              .departmentCode
              .trim()
              .toUpperCase(),
        }),
      }
    );
  };

export const deleteDepartment =
  async (
    departmentId
  ) => {
    if (!departmentId) {
      throw new Error(
        "Department ID is required."
      );
    }

    return request(
      `${BASE_URL}/${departmentId}`,
      {
        method: "DELETE",
      }
    );
  };