import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";

const BASE_URL =
  `${API_BASE_URL}/api/teams`;

const handleResponse = async (response) => {
  if (!response.ok) {
    let message =
      `Request failed with status ${response.status}.`;

    try {
      const contentType =
        response.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        const data = await response.json();

        message =
          data?.message ||
          data?.error ||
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

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  const contentType =
    response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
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

export const getAllTeams = async () => {
  return request(
    BASE_URL,
    {
      method: "GET",
    }
  );
};

export const getTeamById = async (
  teamId
) => {
  if (!teamId) {
    throw new Error(
      "Team ID is required."
    );
  }

  return request(
    `${BASE_URL}/${teamId}`,
    {
      method: "GET",
    }
  );
};

export const getMyTeam = async () => {
  return request(
    `${BASE_URL}/my-team`,
    {
      method: "GET",
    }
  );
};

export const createTeam = async (
  teamName,
  teamLeadId
) => {
  if (!teamName?.trim()) {
    throw new Error(
      "Team name is required."
    );
  }

  if (!teamLeadId) {
    throw new Error(
      "Team Lead is required."
    );
  }

  const params =
    new URLSearchParams({
      teamName:
        teamName.trim(),

      teamLeadId:
        String(teamLeadId),
    });

  return request(
    `${BASE_URL}?${params.toString()}`,
    {
      method: "POST",
    }
  );
};

export const addTeamMember = async (
  teamId,
  employeeId
) => {
  if (!teamId) {
    throw new Error(
      "Team ID is required."
    );
  }

  if (!employeeId) {
    throw new Error(
      "Employee ID is required."
    );
  }

  return request(
    `${BASE_URL}/${teamId}/members/${employeeId}`,
    {
      method: "POST",
    }
  );
};

export const removeTeamMember = async (
  teamId,
  employeeId
) => {
  if (!teamId) {
    throw new Error(
      "Team ID is required."
    );
  }

  if (!employeeId) {
    throw new Error(
      "Employee ID is required."
    );
  }

  return request(
    `${BASE_URL}/${teamId}/members/${employeeId}`,
    {
      method: "DELETE",
    }
  );
};