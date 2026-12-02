import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";


const BASE_URL =
  `${API_BASE_URL}/api/attendance`;


// =========================================================
// RESPONSE HANDLER
// =========================================================

const handleResponse = async (
  response
) => {

  const text =
    await response.text();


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


// =========================================================
// COMMON REQUEST
// =========================================================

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

    if (
      error instanceof TypeError
    ) {

      throw new Error(
        "Unable to connect to the server. Please try again."
      );

    }


    throw error;

  }

};


// =========================================================
// CHECK IN
// =========================================================

export const checkIn = async (
  employeeId,
  latitude,
  longitude,
  capturedFace = null
) => {

  /*
   * capturedFace is intentionally kept
   * in the frontend flow for the upcoming
   * face verification / liveness integration.
   *
   * The current Attendance backend accepts
   * employeeId + latitude + longitude only.
   */

  return request(
    `${BASE_URL}/check-in`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({

        employeeId:
          Number(employeeId),

        latitude:
          Number(latitude),

        longitude:
          Number(longitude),

      }),

    }
  );

};


// =========================================================
// CHECK OUT
// =========================================================

export const checkOut = async (
  employeeId
) => {

  return request(
    `${BASE_URL}/check-out/${employeeId}`,
    {
      method: "PUT",
    }
  );

};


// =========================================================
// GET ALL ATTENDANCE
// =========================================================

export const getAllAttendance =
  async () => {

    return request(
      BASE_URL,
      {
        method: "GET",
      }
    );

  };


// =========================================================
// GET ATTENDANCE BY ID
// =========================================================

export const getAttendanceById =
  async (
    attendanceId
  ) => {

    return request(
      `${BASE_URL}/${attendanceId}`,
      {
        method: "GET",
      }
    );

  };


// =========================================================
// GET EMPLOYEE ATTENDANCE
// =========================================================

export const getEmployeeAttendance =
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