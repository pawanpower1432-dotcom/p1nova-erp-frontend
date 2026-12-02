import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/salary`;

const handleResponse = async (response) => {
  const text = await response.text();

  if (!response.ok) {
    throw new Error(
      `Status: ${response.status} - ${text}`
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

export const getAllSalaryHistory =
  async () => {
    return request(
      BASE_URL,
      {
        method: "GET",
      }
    );
  };

export const getEmployeeSalaryHistory =
  async (
    employeeId
  ) => {
    return request(
      `${BASE_URL}/employee/${employeeId}`,
      {
        method: "GET",
      }
    );
  };

export const getCurrentSalary =
  async (
    employeeId
  ) => {
    return request(
      `${BASE_URL}/employee/${employeeId}/current`,
      {
        method: "GET",
      }
    );
  };

export const createSalary =
  async (
    salaryData
  ) => {
    return request(
      BASE_URL,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          employeeId: Number(
            salaryData.employeeId
          ),

          monthlySalary: Number(
            salaryData.monthlySalary
          ),

          effectiveFrom:
            salaryData.effectiveFrom,
        }),
      }
    );
  };

export const updateSalary =
  async (
    salaryId,
    salaryData
  ) => {
    return request(
      `${BASE_URL}/${salaryId}`,
      {
        method: "PUT",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          employeeId: Number(
            salaryData.employeeId
          ),

          monthlySalary: Number(
            salaryData.monthlySalary
          ),

          effectiveFrom:
            salaryData.effectiveFrom,
        }),
      }
    );
  };