import { API_BASE_URL } from "./apiConfig";

import apiClient from "./apiClient"; 

const BASE_URL =
  `${API_BASE_URL}/api/dashboard`;

export const getDashboard = async () => {

  const response =
    await apiClient(
      BASE_URL,
      {
        method: "GET",
      }
    );

  if (!response.ok) {

    let message =
      "Unable to load dashboard.";

    try {

      const errorData =
        await response.json();

      message =
        errorData?.message ||
        message;

    } catch {

      try {
        const text =
          await response.text();

        if (text) {
          message = text;
        }
      } catch {
        message =
          "Unable to load dashboard.";
      }

    }

    throw new Error(
      message
    );

  }

  return await response.json();

};