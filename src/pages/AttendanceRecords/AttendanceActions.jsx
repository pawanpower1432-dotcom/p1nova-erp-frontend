import React, {
  useEffect,
  useState,
} from "react";

import "./AttendanceActions.css";

import FaceVerificationModal from "./FaceVerificationModal";

function AttendanceActions({
  employees,
  attendance,
  actionLoading,
  onCheckIn,
  onCheckOut,
}) {
  // =========================================================
  // STATE
  // =========================================================

  const [faceModalOpen, setFaceModalOpen] =
    useState(false);

  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [locationLoading, setLocationLoading] =
    useState(false);

  const [locationError, setLocationError] =
    useState("");


  // =========================================================
  // TODAY
  // =========================================================

  const today =
    new Date()
      .toISOString()
      .split("T")[0];


  // =========================================================
  // CLEANUP LOCATION ERROR
  // =========================================================

  useEffect(() => {
    if (!faceModalOpen) {
      setLocationLoading(false);
      setLocationError("");
    }
  }, [faceModalOpen]);


  // =========================================================
  // GET TODAY ATTENDANCE
  // =========================================================

  const getTodayAttendance = (
    employeeId
  ) => {
    return attendance.find(
      (record) =>
        Number(record.employeeId) ===
          Number(employeeId) &&
        record.attendanceDate === today
    );
  };


  // =========================================================
  // CHECK-IN BUTTON
  // =========================================================

  const handleCheckInClick = (
    employee
  ) => {
    setSelectedEmployee(employee);
    setLocationError("");
    setFaceModalOpen(true);
  };


  // =========================================================
  // GET CURRENT LOCATION
  // =========================================================

  const getCurrentLocation = () => {
    return new Promise(
      (resolve, reject) => {

        if (
          !navigator.geolocation
        ) {
          reject(
            new Error(
              "Location services are not supported on this device."
            )
          );

          return;
        }

        navigator.geolocation.getCurrentPosition(
          (position) => {

            resolve({
              latitude:
                position.coords.latitude,

              longitude:
                position.coords.longitude,
            });

          },

          (error) => {

            let message =
              "Unable to get your current location.";

            if (
              error.code ===
              error.PERMISSION_DENIED
            ) {
              message =
                "Location permission was denied. Please allow location access and try again.";

            } else if (
              error.code ===
              error.POSITION_UNAVAILABLE
            ) {
              message =
                "Your current location is unavailable. Please check GPS/location services.";

            } else if (
              error.code ===
              error.TIMEOUT
            ) {
              message =
                "Location request timed out. Please try again.";
            }

            reject(
              new Error(message)
            );
          },

          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0,
          }
        );
      }
    );
  };


  // =========================================================
  // FACE CAPTURE CONTINUE
  // =========================================================

  const handleFaceCapture = async (
    capturedFace
  ) => {

    if (!selectedEmployee) {
      return;
    }

    try {

      setLocationLoading(true);
      setLocationError("");

      /*
       * Get fresh device location
       * after face capture.
       */
      const location =
        await getCurrentLocation();

      /*
       * Close verification modal
       * only after location succeeds.
       */
      setFaceModalOpen(false);

      /*
       * Send employee + GPS + captured
       * face frame to parent.
       *
       * Real liveness and face matching
       * will be integrated before final
       * attendance authorization.
       */
      await onCheckIn(
        selectedEmployee.id,
        location.latitude,
        location.longitude,
        capturedFace
      );

      setSelectedEmployee(null);

    } catch (error) {

      console.error(
        "Face/location verification error:",
        error
      );

      setLocationError(
        error?.message ||
        "Unable to verify your location."
      );

    } finally {

      setLocationLoading(false);

    }
  };


  // =========================================================
  // CLOSE FACE MODAL
  // =========================================================

  const handleFaceModalClose = () => {

    if (locationLoading) {
      return;
    }

    setFaceModalOpen(false);
    setSelectedEmployee(null);
    setLocationError("");
  };


  // =========================================================
  // RENDER
  // =========================================================

  return (
    <>
      <div className="attendance-card attendance-actions-card">

        {/* =====================================================
            CARD HEADER
            ===================================================== */}

        <div className="card-header">

          <div>
            <h2>
              Today's Attendance
            </h2>

            <p>
              Manage employee check-in and
              check-out for today.
            </p>
          </div>

        </div>


        {/* =====================================================
            LOCATION ERROR
            ===================================================== */}

        {locationError && (
          <div className="error-message">
            {locationError}
          </div>
        )}


        {/* =====================================================
            TABLE
            ===================================================== */}

        <div className="attendance-actions-table-wrapper">

          <table className="attendance-actions-table">

            <thead>

              <tr>

                <th>
                  EMPLOYEE
                </th>

                <th>
                  EMPLOYEE ID
                </th>

                <th>
                  STATUS
                </th>

                <th>
                  CHECK IN
                </th>

                <th>
                  CHECK OUT
                </th>

              </tr>

            </thead>


            <tbody>

              {employees.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="attendance-actions-empty"
                  >
                    No employees found.
                  </td>

                </tr>

              ) : (

                employees.map(
                  (employee) => {

                    const record =
                      getTodayAttendance(
                        employee.id
                      );

                    const isWeekOff =
                      record?.status ===
                      "WEEK_OFF";

                    const isCheckedIn =
                      Boolean(
                        record?.checkIn
                      );

                    const isCheckedOut =
                      Boolean(
                        record?.checkOut
                      );


                    return (

                      <tr
                        key={employee.id}
                        className="attendance-actions-row"
                      >

                        {/* =====================================
                            EMPLOYEE
                            ===================================== */}

                        <td>

                          <div className="attendance-actions-employee">

                            <div className="attendance-actions-avatar">

                              {employee.name
                                ?.charAt(0)
                                .toUpperCase()}

                            </div>

                            <div className="attendance-actions-employee-info">

                              <strong>
                                {employee.name}
                              </strong>

                            </div>

                          </div>

                        </td>


                        {/* =====================================
                            EMPLOYEE ID
                            ===================================== */}

                        <td>

                          <span className="attendance-actions-employee-id">
                            EMP-{employee.id}
                          </span>

                        </td>


                        {/* =====================================
                            STATUS
                            ===================================== */}

                        <td>

                          {!record && (

                            <span className="not-marked-label">
                              Not Marked
                            </span>

                          )}

                          {record && (

                            <span
                              className={`status-badge ${String(
                                record.status
                              ).toLowerCase()}`}
                            >

                              <span className="status-dot"></span>

                              {record.status}

                            </span>

                          )}

                        </td>


                        {/* =====================================
                            CHECK IN
                            ===================================== */}

                        <td>

                          <button
                            type="button"
                            className="attendance-action-button check-in"
                            disabled={
                              actionLoading ||
                              locationLoading ||
                              isCheckedIn ||
                              isWeekOff
                            }
                            onClick={() =>
                              handleCheckInClick(
                                employee
                              )
                            }
                          >
                            {isCheckedIn
                              ? "Checked In"
                              : "Check In"}
                          </button>

                        </td>


                        {/* =====================================
                            CHECK OUT
                            ===================================== */}

                        <td>

                          <button
                            type="button"
                            className="attendance-action-button checkout"
                            disabled={
                              actionLoading ||
                              locationLoading ||
                              !isCheckedIn ||
                              isCheckedOut ||
                              isWeekOff
                            }
                            onClick={() =>
                              onCheckOut(
                                employee.id
                              )
                            }
                          >
                            {isCheckedOut
                              ? "Checked Out"
                              : "Check Out"}
                          </button>

                        </td>

                      </tr>

                    );

                  }
                )

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =======================================================
          FACE VERIFICATION MODAL
          ======================================================= */}

      <FaceVerificationModal
        open={faceModalOpen}
        employee={selectedEmployee}
        onClose={
          handleFaceModalClose
        }
        onCapture={
          handleFaceCapture
        }
      />

    </>
  );
}

export default AttendanceActions;