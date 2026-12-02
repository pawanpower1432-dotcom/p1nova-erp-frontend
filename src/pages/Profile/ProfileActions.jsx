import React from "react";

import "./ProfileActions.css";


function ProfileActions({
  editing = false,
  saving = false,
  onEdit,
  onCancel,
}) {

  if (!editing) {

    return (

      <div className="profile-actions">

        <button
          type="button"
          className="profile-edit-button"
          onClick={onEdit}
          disabled={saving}
        >
          Edit Profile
        </button>

      </div>

    );

  }


  return (

    <div className="profile-actions">

      <button
        type="button"
        className="profile-cancel-button"
        onClick={onCancel}
        disabled={saving}
      >
        Cancel
      </button>


      <button
        type="submit"
        className="profile-save-button"
        disabled={saving}
      >
        {saving
          ? "Saving..."
          : "Save Changes"}
      </button>

    </div>

  );

}


export default ProfileActions;