import React, { useRef, useState } from "react";

import { getProfilePhotoUrl } from "../../services/profileService";

import "./ProfilePhoto.css";


function ProfilePhoto({
  profile,
  uploading = false,
  onUpload,
}) {

  const fileInputRef = useRef(null);

  const [imageError, setImageError] = useState(false);

  const name =
    profile?.name?.trim() ||
    profile?.username?.trim() ||
    "User";

  const photoUrl =
    getProfilePhotoUrl(
      profile?.profilePhotoUrl
    );

  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(
        (part) =>
          part.charAt(0).toUpperCase()
      )
      .join("") || "U";


  const showPhoto =
    Boolean(photoUrl) &&
    !imageError;


  const handleSelectPhoto = () => {

    if (uploading) {
      return;
    }

    fileInputRef.current?.click();
  };


  const handleFileChange = (event) => {

    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    if (
      !file.type ||
      ![
        "image/jpeg",
        "image/png",
        "image/webp",
      ].includes(file.type)
    ) {
      event.target.value = "";
      return;
    }

    if (
      file.size >
      5 * 1024 * 1024
    ) {
      event.target.value = "";
      return;
    }

    setImageError(false);

    if (
      typeof onUpload ===
      "function"
    ) {
      onUpload(file);
    }

    event.target.value = "";
  };


  return (
    <section className="profile-photo-section">

      <div className="profile-photo-heading">

        <span className="profile-section-label">
          PROFILE PHOTO
        </span>

        <h2>
          Your photo
        </h2>

        <p>
          Update your profile picture to personalize your account.
        </p>

      </div>


      <div className="profile-photo-content">

        <div className="profile-photo-wrapper">

          {showPhoto ? (

            <img
              src={`${photoUrl}?v=${encodeURIComponent(
                profile?.profilePhotoUrl || ""
              )}`}
              alt={`${name} profile`}
              className="profile-photo-image"
              onError={() => {
                setImageError(true);
              }}
            />

          ) : (

            <div
              className="profile-photo-placeholder"
              aria-label={`${name} profile`}
            >
              {initials}
            </div>

          )}


          {uploading && (

            <div
              className="profile-photo-loading"
              aria-label="Uploading profile photo"
            >
              <span />
            </div>

          )}

        </div>


        <div className="profile-photo-info">

          <strong>
            {name}
          </strong>

          <span>
            {profile?.email ||
              "No email available"}
          </span>


          <button
            type="button"
            className="profile-photo-upload-button"
            onClick={handleSelectPhoto}
            disabled={uploading}
          >
            {uploading
              ? "Uploading..."
              : showPhoto
                ? "Change Photo"
                : "Upload Photo"}
          </button>


          <small>
            JPG, PNG or WEBP · Maximum 5MB
          </small>

        </div>

      </div>


      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        hidden
      />

    </section>
  );
}


export default ProfilePhoto;