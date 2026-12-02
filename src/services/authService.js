import { API_BASE_URL } from"./apiConfig";

// =========================================================
// AUTH SERVICE
// =========================================================
// Contains all Authentication & Access related API calls.
// UI components should NOT directly use fetch().
// =========================================================

const BASE_URL = `${API_BASE_URL}/api/auth`;


// =========================================================
// GET ACCESS TOKEN
// =========================================================

const getAccessToken = () => {

  return localStorage.getItem("accessToken");

};


// =========================================================
// COMMON HEADERS
// =========================================================

const getHeaders = () => {

  const token = getAccessToken();

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

};


// =========================================================
// HANDLE API RESPONSE
// =========================================================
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
  } catch (error) {
    return text;
  }
};

// =========================================================
// GET ALL USERS
// =========================================================

export const getAllUsers = async () => {

  const response = await fetch(
    `${BASE_URL}/users`,
    {
      method: "GET",
      headers: getHeaders(),
    }
  );
  const data = await handleResponse(response);

  return data;
};


// =========================================================
// CREATE USER ACCOUNT
// =========================================================

export const createUser = async (userData) => {

  const response = await fetch(
    `${BASE_URL}/create-account`,
    {
      method: "POST",

      headers: getHeaders(),

      body: JSON.stringify({
        employeeId: Number(userData.employeeId),
        username: userData.username,
        password: userData.password,
        role: userData.role,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// UPDATE USER ROLE
// =========================================================

export const updateUserRole = async (
  username,
  role
) => {

  const response = await fetch(
    `${BASE_URL}/role`,
    {
      method: "PATCH",

      headers: getHeaders(),

      body: JSON.stringify({
        username: username,
        role: role,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// LOGIN
// =========================================================

export const login = async (
  username,
  password
) => {

  const response = await fetch(
    `${BASE_URL}/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username,
        password,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// REFRESH TOKEN
// =========================================================

export const refreshToken = async (
  refreshToken
) => {

  const response = await fetch(
    `${BASE_URL}/refresh`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        refreshToken,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// FORGOT PASSWORD
// =========================================================

export const forgotPassword = async (
  username
) => {

  const response = await fetch(
    `${BASE_URL}/forgot-password`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        username,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// RESET PASSWORD
// =========================================================

export const resetPassword = async (
  token,
  newPassword
) => {

  const response = await fetch(
    `${BASE_URL}/reset-password`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        token,
        newPassword,
      }),
    }
  );

  return handleResponse(response);
};


// =========================================================
// CHANGE CREDENTIALS
// =========================================================

export const changeCredentials = async (
  currentPassword,
  newUsername,
  newPassword
) => {

  const response = await fetch(
    `${BASE_URL}/change-credentials`,
    {
      method: "PATCH",

      headers: getHeaders(),

      body: JSON.stringify({
        currentPassword,
        newUsername,
        newPassword,
      }),
    }
  );

  return handleResponse(response);
};