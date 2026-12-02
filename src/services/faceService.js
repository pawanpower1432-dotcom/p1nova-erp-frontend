import apiClient from "./apiClient";
import { API_BASE_URL } from "./apiConfig";

const BASE_URL = `${API_BASE_URL}/api/face`;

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

const request = async (url, options = {}) => {
  try {
    const response = await apiClient(url, options);
    return await handleResponse(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the server. Please try again."
      );
    }

    throw error;
  }
};

/*
 * Create AWS Face Liveness session.
 */

export const getLivenessSession = async () =>
  request(`${BASE_URL}/liveness/session`, {
    method: "POST",
  });

export const getLivenessCredentials = async () =>
  request(`${BASE_URL}/liveness/credentials`, {
    method: "GET",
  });

export const getLivenessResult = async (sessionId) =>
  request(
    `${BASE_URL}/liveness/${sessionId}/result`,
    {
      method: "GET",
    }
  );

/*
 * Get employee face enrollment status.
 */
export const getFaceEnrollment = async (employeeId) =>
  request(
    `${BASE_URL}/enrollment/${employeeId}`,
    {
      method: "GET",
    }
  );

/*
 * Enroll employee face.
 * Actual biometric provider integration
 * will be connected after liveness flow testing.
 */
export const enrollFace = async (
  employeeId,
  biometricReference,
  provider
) =>
  request(`${BASE_URL}/enroll`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      employeeId: Number(employeeId),
      biometricReference,
      provider,
    }),
  });

/*
 * Re-enroll employee face.
 */
export const reEnrollFace = async (
  employeeId,
  biometricReference,
  provider
) =>
  request(`${BASE_URL}/re-enroll`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      employeeId: Number(employeeId),
      biometricReference,
      provider,
    }),
  });

/*
 * Verify employee face.
 */
export const verifyFace = async (
  employeeId,
  livenessVerified,
  biometricReference = null
) =>
  request(`${BASE_URL}/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      employeeId: Number(employeeId),
      livenessVerified: Boolean(livenessVerified),
      biometricReference,
    }),
  });