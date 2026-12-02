import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  getMyProfile,
  updateMyProfile,
  uploadProfilePhoto,
} from "../../services/profileService";

import FaceLivenessModal from "../../components/FaceRecognition/FaceLivenessModal";

import ProfileHeader from "./ProfileHeader";
import ProfilePhoto from "./ProfilePhoto";
import ProfileDetails from "./ProfileDetails";
import ProfileActions from "./ProfileActions";

import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [editing, setEditing] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [faceLivenessOpen, setFaceLivenessOpen] =
    useState(false);

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyProfile();

      setProfile(data);

      setFormData({
        name: data?.name || "",
        email: data?.email || "",
        phone: data?.phone || "",
      });
    } catch (err) {
      console.error("Load profile error:", err);

      setProfile(null);

      setError(
        err?.message ||
          "Unable to load your profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProfile();
  }, [loadProfile]);

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }, []);

  const handleEdit = useCallback(() => {
    if (!profile) {
      return;
    }

    setFormData({
      name: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
    });

    setError("");
    setSuccess("");
    setEditing(true);
  }, [profile]);

  const handleCancel = useCallback(() => {
    if (saving) {
      return;
    }

    setFormData({
      name: profile?.name || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
    });

    setError("");
    setSuccess("");
    setEditing(false);
  }, [profile, saving]);

  const handleSave = useCallback(
    async (event) => {
      event.preventDefault();

      if (saving) {
        return;
      }

      const name = formData.name.trim();
      const email = formData.email.trim();
      const phone = formData.phone.trim();

      if (!name) {
        setError("Name is required.");
        return;
      }

      if (!email) {
        setError("Email is required.");
        return;
      }

      if (!phone) {
        setError("Phone number is required.");
        return;
      }

      try {
        setSaving(true);
        setError("");
        setSuccess("");

        const updatedProfile =
          await updateMyProfile({
            name,
            email,
            phone,
          });

        setProfile(updatedProfile);

        setFormData({
          name: updatedProfile?.name || "",
          email: updatedProfile?.email || "",
          phone: updatedProfile?.phone || "",
        });

        setEditing(false);
        setSuccess(
          "Profile updated successfully."
        );
      } catch (err) {
        console.error(
          "Update profile error:",
          err
        );

        setError(
          err?.message ||
            "Unable to update your profile."
        );
      } finally {
        setSaving(false);
      }
    },
    [formData, saving]
  );

  const handlePhotoUpload = useCallback(
    async (file) => {
      if (!file || uploadingPhoto) {
        return;
      }

      try {
        setUploadingPhoto(true);
        setError("");
        setSuccess("");

        const photoUrl =
          await uploadProfilePhoto(file);

        setProfile((previous) => {
          if (!previous) {
            return previous;
          }

          return {
            ...previous,
            profilePhotoUrl: photoUrl,
          };
        });

        setSuccess(
          "Profile photo updated successfully."
        );
      } catch (err) {
        console.error(
          "Profile photo upload error:",
          err
        );

        setError(
          err?.message ||
            "Unable to upload profile photo."
        );
      } finally {
        setUploadingPhoto(false);
      }
    },
    [uploadingPhoto]
  );

  const handleRegisterFace = useCallback(() => {
    setError("");
    setSuccess("");
    setFaceLivenessOpen(true);
  }, []);

  const handleFaceLivenessSuccess = useCallback(
    (result) => {
      console.log(
        "Face Liveness succeeded:",
        result
      );

      setFaceLivenessOpen(false);

      setSuccess(
        "Face liveness verification completed successfully."
      );
    },
    []
  );

  const handleFaceLivenessFailure = useCallback(
    (err) => {
      console.error(
        "Face Liveness failed:",
        err
      );

      setFaceLivenessOpen(false);

      setError(
        "Face liveness verification failed. Please try again."
      );
    },
    []
  );

  const clearMessages = useCallback(() => {
    setError("");
    setSuccess("");
  }, []);

  if (loading) {
    return (
      <main className="profile-page">
        <div className="profile-loading">
          <div className="profile-loading-spinner" />
          <p>Loading profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <div className="profile-container">
        <ProfileHeader profile={profile} />

        {error && (
          <div
            className="profile-message profile-message-error"
            role="alert"
          >
            <span>!</span>
            <p>{error}</p>

            <button
              type="button"
              onClick={clearMessages}
              aria-label="Close error message"
            >
              ×
            </button>
          </div>
        )}

        {success && (
          <div
            className="profile-message profile-message-success"
            role="status"
          >
            <span>✓</span>
            <p>{success}</p>

            <button
              type="button"
              onClick={clearMessages}
              aria-label="Close success message"
            >
              ×
            </button>
          </div>
        )}

        {profile ? (
          <>
            <div className="profile-content">
              <div className="profile-card">
                <ProfilePhoto
                  profile={profile}
                  uploading={uploadingPhoto}
                  onUpload={handlePhotoUpload}
                />

                <form
                  className="profile-edit-form"
                  onSubmit={handleSave}
                >
                  <ProfileDetails
                    profile={profile}
                    formData={formData}
                    editing={editing}
                    saving={saving}
                    onChange={handleChange}
                  />

                  <ProfileActions
                    editing={editing}
                    saving={saving}
                    onEdit={handleEdit}
                    onCancel={handleCancel}
                  />
                </form>
              </div>
            </div>

            <section
              className="profile-face-section"
              aria-labelledby="face-recognition-title"
            >
              <div className="profile-face-card">
                <div className="profile-face-icon">
                  <span>◉</span>
                </div>

                <div className="profile-face-content">
                  <div className="profile-face-heading">
                    <div>
                      <h2 id="face-recognition-title">
                        Face Recognition
                      </h2>

                      <p>
                        Secure biometric verification
                        for attendance check-in.
                      </p>
                    </div>

                    <span className="profile-face-status">
                      Not Registered
                    </span>
                  </div>

                  <div className="profile-face-info">
                    <div className="profile-face-info-item">
                      <span className="profile-face-info-icon">
                        ✓
                      </span>

                      <div>
                        <strong>
                          One-time enrollment
                        </strong>

                        <p>
                          Register your face once
                          using secure liveness
                          verification.
                        </p>
                      </div>
                    </div>

                    <div className="profile-face-info-item">
                      <span className="profile-face-info-icon">
                        ◉
                      </span>

                      <div>
                        <strong>
                          Secure attendance
                        </strong>

                        <p>
                          Daily attendance will use
                          face verification and
                          liveness.
                        </p>
                      </div>
                    </div>

                    <div className="profile-face-info-item">
                      <span className="profile-face-info-icon">
                        ↻
                      </span>

                      <div>
                        <strong>
                          Re-enrollment available
                        </strong>

                        <p>
                          You can re-register when
                          biometric verification needs
                          attention.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="profile-face-actions">
                    <button
                      type="button"
                      className="profile-face-register-btn"
                      onClick={handleRegisterFace}
                    >
                      <span>◉</span>
                      Register My Face
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <FaceLivenessModal
              open={faceLivenessOpen}
              onClose={() =>
                setFaceLivenessOpen(false)
              }
              onSuccess={
                handleFaceLivenessSuccess
              }
              onFailure={
                handleFaceLivenessFailure
              }
            />
          </>
        ) : (
          <div className="profile-empty">
            <div className="profile-empty-icon">
              !
            </div>

            <h2>Profile unavailable</h2>

            <p>
              Your employee profile could not be
              loaded.
            </p>

            <button
              type="button"
              className="profile-retry-button"
              onClick={loadProfile}
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Profile;