import apiClient from "./apiClient";

import { API_BASE_URL } from "./apiConfig";


const BASE_URL =
    `${API_BASE_URL}/api/profile`;  

const handleResponse = async (response) => {

    if (!response.ok) {

        let message = "";

        try {

            const data =
                await response.json();

            message =
                data?.message ||
                data?.error ||
                "";

        } catch {

            try {
                message = await response.text();
            } catch {
                message = "";
            }
        }

        throw new Error(
            message ||
            `Request failed with status ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    const contentType =
        response.headers.get("content-type") || "";

    if (
        contentType.includes(
            "application/json"
        )
    ) {
        return response.json();
    }

    return response.text();
};

export const getMyProfile = async () => {

    const response =
        await apiClient(
            `${BASE_URL}/me`,
            {
                method: "GET",
            }
        );

    return handleResponse(response);
};

export const updateMyProfile = async (
    profileData
) => {

    if (!profileData) {
        throw new Error(
            "Profile data is required."
        );
    }

    const response =
        await apiClient(
            `${BASE_URL}/me`,
            {
                method: "PUT",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify({
                    name:
                        profileData.name?.trim() ||
                        "",
                    email:
                        profileData.email?.trim() ||
                        "",
                    phone:
                        profileData.phone?.trim() ||
                        "",
                }),
            }
        );

    return handleResponse(response);
};

export const uploadProfilePhoto = async (
    file
) => {

    if (!file) {
        throw new Error(
            "Profile photo is required."
        );
    }

    if (!file.type?.startsWith("image/")) {
        throw new Error(
            "Only image files are allowed."
        );
    }

    if (file.size > 15 * 1024 * 1024) {
        throw new Error(
            "Profile photo must be less than 15MB."
        );
    }

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await apiClient(
            `${BASE_URL}/photo`,
            {
                method: "POST",
                body: formData,
            }
        );

    return handleResponse(response);
};

export const getProfilePhotoUrl = (
    photoPath
) => {

    if (!photoPath) {
        return "";
    }

    if (
        photoPath.startsWith("http://") ||
        photoPath.startsWith("https://")
    ) {
        return photoPath;
    }

    return `${API_BASE_URL}${
        photoPath.startsWith("/")
            ? photoPath
            : `/${photoPath}`
    }`;
};