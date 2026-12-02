import React, { useState } from "react";

import { getProfilePhotoUrl } from "../../services/profileService";

import "./ProfileHeader.css";


function ProfileHeader({ profile }) {

  const [imageError, setImageError] = useState(false);

  const name =
    profile?.name ||
    profile?.username ||
    "My Profile";

  const role =
    String(profile?.role || "EMPLOYEE").toUpperCase();

  const photoUrl =
    getProfilePhotoUrl(
      profile?.profilePhotoUrl
    );

  const showPhoto =
    Boolean(photoUrl) &&
    !imageError;


  return (

    <header className="profile-header">

      <div className="profile-header-content">

        <div className="profile-header-text">

          <span className="profile-header-eyebrow">
            ACCOUNT
          </span>

          <h1>
            My Profile
          </h1>

          <p>
            View and manage your personal
            and professional information.
          </p>

        </div>


        <div className="profile-header-user">

          <div className="profile-header-avatar">

            {showPhoto ? (

              <img
                src={`${photoUrl}?v=${encodeURIComponent(
                  profile?.profilePhotoUrl || ""
                )}`}
                alt={`${name} profile`}
                className="profile-header-avatar-image"
                onError={() => {
                  setImageError(true);
                }}
              />

            ) : (

              name
                .charAt(0)
                .toUpperCase()

            )}

          </div>


          <div className="profile-header-user-info">

            <strong>
              {name}
            </strong>

            <span>
              {role}
            </span>

          </div>

        </div>

      </div>

    </header>

  );

}


export default ProfileHeader;