import React from "react";

import "./DeleteDepartmentModal.css";


function DeleteDepartmentModal({
  department,
  deleting,
  onConfirm,
  onClose,
}) {

  if (!department) {
    return null;
  }


  return (

    <div
      className="department-modal-overlay"
      onMouseDown={(event) => {

        if (
          event.target ===
          event.currentTarget
        ) {

          if (!deleting) {
            onClose();
          }

        }

      }}
    >

      <div
        className="department-delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-department-title"
      >


        {/* =================================================
            WARNING ICON
            ================================================= */}

        <div className="department-delete-icon">
          !
        </div>


        {/* =================================================
            TITLE
            ================================================= */}

        <h2 id="delete-department-title">
          Delete Department?
        </h2>


        {/* =================================================
            MESSAGE
            ================================================= */}

        <p>

          Are you sure you want to delete{" "}

          <strong>
            {department.departmentName}
          </strong>

          ?

          <br />

          This action cannot be undone.

        </p>


        {/* =================================================
            ACTIONS
            ================================================= */}

        <div className="department-delete-actions">


          {/* CANCEL */}

          <button
            type="button"
            className="department-cancel-button"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </button>


          {/* DELETE */}

          <button
            type="button"
            className="department-confirm-delete-button"
            onClick={onConfirm}
            disabled={deleting}
          >

            {deleting ? (

              <>
                <span className="department-button-spinner"></span>

                Deleting...
              </>

            ) : (

              "Delete Department"

            )}

          </button>

        </div>

      </div>

    </div>

  );

}


export default DeleteDepartmentModal;