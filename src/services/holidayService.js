import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/holidays`;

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

export const getAllHolidays = async () => {
  return request(
    BASE_URL,
    {
      method: "GET",
    }
  );
};

export const getHolidayById = async (
  holidayId
) => {
  if (!holidayId) {
    throw new Error(
      "Holiday ID is required."
    );
  }

  return request(
    `${BASE_URL}/${holidayId}`,
    {
      method: "GET",
    }
  );
};

export const createHoliday = async (
  holidayData
) => {
  if (!holidayData) {
    throw new Error(
      "Holiday data is required."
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

      body: JSON.stringify(
        holidayData
      ),
    }
  );
};

export const updateHoliday = async (
  holidayId,
  holidayData
) => {
  if (!holidayId) {
    throw new Error(
      "Holiday ID is required."
    );
  }

  if (!holidayData) {
    throw new Error(
      "Holiday data is required."
    );
  }

  return request(
    `${BASE_URL}/${holidayId}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(
        holidayData
      ),
    }
  );
};

export const deleteHoliday = async (
  holidayId
) => {
  if (!holidayId) {
    throw new Error(
      "Holiday ID is required."
    );
  }

  return request(
    `${BASE_URL}/${holidayId}`,
    {
      method: "DELETE",
    }
  );
};