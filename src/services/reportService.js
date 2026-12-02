import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/reports`;

const DOWNLOAD_BASE_URL =
  `${API_BASE_URL}/api/reports/download`;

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

export const getReport = async () => {
  return request(
    BASE_URL,
    {
      method: "GET",
    }
  );
};

export const getEmployeeReport =
  async () => {
    return request(
      `${BASE_URL}/employees`,
      {
        method: "GET",
      }
    );
  };

export const getAttendanceReport =
  async () => {
    return request(
      `${BASE_URL}/attendance`,
      {
        method: "GET",
      }
    );
  };

export const getLeaveReport =
  async () => {
    return request(
      `${BASE_URL}/leaves`,
      {
        method: "GET",
      }
    );
  };

export const getPayrollReport =
  async () => {
    return request(
      `${BASE_URL}/payroll`,
      {
        method: "GET",
      }
    );
  };

export const downloadReport =
  async (
    reportType,
    format
  ) => {
    const response =
      await apiClient(
        `${DOWNLOAD_BASE_URL}/${reportType}/${format}`,
        {
          method: "GET",
        }
      );

    if (!response.ok) {
      const text =
        await response.text();

      throw new Error(
        `Status: ${response.status} - ${text}`
      );
    }

    const blob =
      await response.blob();

    if (!blob.size) {
      throw new Error(
        "The downloaded report is empty."
      );
    }

    const contentDisposition =
      response.headers.get(
        "Content-Disposition"
      );

    let fileName =
      `${reportType}-report.${format === "pdf"
        ? "pdf"
        : "xlsx"
      }`;

    if (contentDisposition) {
      const match =
        contentDisposition.match(
          /filename="?([^"]+)"?/i
        );

      if (match?.[1]) {
        fileName =
          match[1];
      }
    }

    const blobUrl =
      window.URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href =
      blobUrl;

    link.download =
      fileName;

    document.body.appendChild(
      link
    );

    link.click();

    link.remove();

    window.URL.revokeObjectURL(
      blobUrl
    );

    return fileName;
  };