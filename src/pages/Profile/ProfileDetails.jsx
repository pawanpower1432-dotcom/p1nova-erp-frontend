import React from "react";

import "./ProfileDetails.css";


function ProfileDetails({
  profile,
  formData,
  editing = false,
  saving = false,
  onChange,
}) {

  const formatRole = (role) => {

    if (!role) {
      return "Employee";
    }

    return String(role)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );

  };


  const formatStatus = (status) => {

    if (!status) {
      return "Unknown";
    }

    return String(status)
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );

  };


  return (

    <section className="profile-details-section">

      <div className="profile-details-heading">

        <div>

          <span className="profile-section-label">
            PROFILE INFORMATION
          </span>

          <h2>
            Personal & Professional Details
          </h2>

          <p>
            Keep your personal information
            up to date.
          </p>

        </div>

      </div>


      <div className="profile-details-grid">

        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Full Name
          </span>

          {editing ? (

            <input
              type="text"
              name="name"
              value={formData?.name || ""}
              onChange={onChange}
              disabled={saving}
              placeholder="Enter your name"
              className="profile-detail-input"
              autoComplete="name"
            />

          ) : (

            <strong>
              {profile?.name || "Not available"}
            </strong>

          )}

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Email Address
          </span>

          {editing ? (

            <input
              type="email"
              name="email"
              value={formData?.email || ""}
              onChange={onChange}
              disabled={saving}
              placeholder="Enter your email"
              className="profile-detail-input"
              autoComplete="email"
            />

          ) : (

            <strong>
              {profile?.email || "Not available"}
            </strong>

          )}

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Phone Number
          </span>

          {editing ? (

            <input
              type="tel"
              name="phone"
              value={formData?.phone || ""}
              onChange={onChange}
              disabled={saving}
              placeholder="Enter your phone number"
              className="profile-detail-input"
              autoComplete="tel"
            />

          ) : (

            <strong>
              {profile?.phone || "Not available"}
            </strong>

          )}

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Username
          </span>

          <strong>
            {profile?.username || "Not available"}
          </strong>

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Role
          </span>

          <strong>
            {formatRole(profile?.role)}
          </strong>

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Department
          </span>

          <strong>
            {profile?.departmentName ||
              "Not assigned"}
          </strong>

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Designation
          </span>

          <strong>
            {profile?.designation ||
              "Not assigned"}
          </strong>

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Salary
          </span>

          <strong>
            {profile?.salary != null
              ? `₹${Number(profile.salary).toLocaleString("en-IN")}`
              : "Not available"}
          </strong>

        </div>


        <div className="profile-detail-card">

          <span className="profile-detail-label">
            Employment Status
          </span>

          <span
            className={
              String(
                profile?.status || ""
              ).toUpperCase() === "ACTIVE"
                ? "profile-status active"
                : "profile-status inactive"
            }
          >

            <span className="profile-status-dot" />

            {formatStatus(profile?.status)}

          </span>

        </div>

      </div>

    </section>

  );

}


export default ProfileDetails;