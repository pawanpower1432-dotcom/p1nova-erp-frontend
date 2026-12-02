import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/payroll`;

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

export const getAllPayroll = async () => {
  return request(
    BASE_URL,
    {
      method: "GET",
    }
  );
};

export const getPayrollById = async (
  payrollId
) => {
  return request(
    `${BASE_URL}/${payrollId}`,
    {
      method: "GET",
    }
  );
};

export const getEmployeePayroll = async (
  employeeId
) => {
  return request(
    `${BASE_URL}/employee/${employeeId}`,
    {
      method: "GET",
    }
  );
};

export const generatePayroll = async (
  payrollData
) => {
  return request(
    `${BASE_URL}/generate`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        employeeId: Number(
          payrollData.employeeId
        ),

        payrollMonth:
          payrollData.payrollMonth.length === 7
            ? `${payrollData.payrollMonth}-01`
            : payrollData.payrollMonth,

        unpaidDays: Number(
          payrollData.unpaidDays || 0
        ),
      }),
    }
  );
};

export const markPayrollAsPaid = async (
  payrollId
) => {
  return request(
    `${BASE_URL}/${payrollId}/pay`,
    {
      method: "PUT",
    }
  );
};