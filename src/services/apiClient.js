import { API_BASE_URL } from "./apiConfig";

const refreshAccessToken = async () => {

  const refreshToken =
    localStorage.getItem("refreshToken");

  if (!refreshToken) {
    throw new Error(
      "Refresh token not found"
    );
  }

  const response =
    await fetch(
      `${API_BASE_URL}/api/auth/refresh`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          refreshToken,
        }),
      }
    );

  const text =
    await response.text();

  if (!response.ok) {
    throw new Error(
      `Status: ${response.status} - ${text}`
    );
  }

  const data =
    text ? JSON.parse(text) : null;

  if (!data?.accessToken) {
    throw new Error(
      "New access token not received"
    );
  }

  localStorage.setItem(
    "accessToken",
    data.accessToken
  );

  if (data.refreshToken) {
    localStorage.setItem(
      "refreshToken",
      data.refreshToken
    );
  }

  return data.accessToken;
};

let refreshPromise = null;

const getNewAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise =
      refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

const logout = () => {
  localStorage.removeItem(
    "accessToken"
  );
  localStorage.removeItem(
    "refreshToken"
  );
  localStorage.removeItem(
    "employeeId"
  );
  localStorage.removeItem("role");
  localStorage.removeItem("username");
  localStorage.removeItem(
    "mustChangePassword"
  );

  window.location.href = "/";
};

const buildHeaders = (
  options,
  accessToken
) => {
  const headers = {
    ...(options.headers || {}),
    Authorization:
      `Bearer ${accessToken}`,
  };

  const isFormData =
    options.body instanceof FormData;

  if (
    options.body &&
    !isFormData &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] =
      "application/json";
  }

  if (isFormData) {
    delete headers["Content-Type"];
  }

  return headers;
};

export const apiClient = async (
  url,
  options = {},
  retry = true
) => {
  const accessToken =
    localStorage.getItem("accessToken");

  const headers =
    buildHeaders(
      options,
      accessToken
    );

  let response;

  try {
    response =
      await fetch(url, {
        ...options,
        headers,
      });
  } catch {
    throw new Error(
      "Network error. Please check your connection."
    );
  }

  if (
    response.status !== 401 ||
    !retry
  ) {
    return response;
  }

  try {
    const newAccessToken =
      await getNewAccessToken();

    const retryHeaders =
      buildHeaders(
        options,
        newAccessToken
      );

    return await fetch(url, {
      ...options,
      headers: retryHeaders,
    });

  } catch {
    logout();

    throw new Error(
      "Session expired. Please login again."
    );
  }
};

export default apiClient;