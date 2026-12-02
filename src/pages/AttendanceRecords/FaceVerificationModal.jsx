import React, { useEffect, useRef, useState } from "react";
import "./FaceVerificationModal.css";

function FaceVerificationModal({
  open,
  employee,
  onClose,
  onCapture,
}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraLoading, setCameraLoading] = useState(true);
  const [cameraError, setCameraError] = useState("");
  const [captured, setCaptured] = useState(false);

  // =========================================================
  // START CAMERA
  // =========================================================

  useEffect(() => {
    if (!open) {
      stopCamera();
      return;
    }

    startCamera();

    return () => {
      stopCamera();
    };
  }, [open]);

  // =========================================================
  // START CAMERA
  // =========================================================

  const startCamera = async () => {
    try {
      setCameraLoading(true);
      setCameraError("");
      setCaptured(false);

      if (
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        throw new Error(
          "Camera access is not supported on this device or browser."
        );
      }

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: {
              ideal: "user",
            },
            width: {
              ideal: 1280,
            },
            height: {
              ideal: 720,
            },
          },
          audio: false,
        });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        await videoRef.current.play();
      }

    } catch (error) {
      console.error(
        "Camera access error:",
        error
      );

      if (
        error?.name ===
        "NotAllowedError"
      ) {
        setCameraError(
          "Camera permission was denied. Please allow camera access and try again."
        );

      } else if (
        error?.name ===
        "NotFoundError"
      ) {
        setCameraError(
          "No camera was found on this device."
        );

      } else if (
        error?.name ===
        "NotReadableError"
      ) {
        setCameraError(
          "The camera is currently being used by another application."
        );

      } else {
        setCameraError(
          error?.message ||
          "Unable to access the camera."
        );
      }

    } finally {
      setCameraLoading(false);
    }
  };

  // =========================================================
  // STOP CAMERA
  // =========================================================

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current
        .getTracks()
        .forEach((track) => {
          track.stop();
        });

      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  // =========================================================
  // RETRY CAMERA
  // =========================================================

  const handleRetry = () => {
    stopCamera();
    startCamera();
  };

  // =========================================================
  // CAPTURE FRAME
  // =========================================================

  const handleCapture = () => {
    const video = videoRef.current;

    if (
      !video ||
      !video.videoWidth ||
      !video.videoHeight
    ) {
      setCameraError(
        "Camera is not ready yet. Please wait a moment."
      );

      return;
    }

    const canvas =
      document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context =
      canvas.getContext("2d");

    if (!context) {
      setCameraError(
        "Unable to capture the camera image."
      );

      return;
    }

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setCameraError(
            "Unable to capture the camera image."
          );

          return;
        }

        const capturedFile =
          new File(
            [blob],
            `attendance-face-${employee?.id || "unknown"}.jpg`,
            {
              type: "image/jpeg",
            }
          );

        setCaptured(true);

        /*
         * IMPORTANT:
         * This only captures the live camera frame.
         *
         * It does NOT claim that the face is verified.
         * Real liveness + face matching will be added
         * after the verification provider is selected.
         */
        if (onCapture) {
          onCapture(capturedFile);
        }
      },
      "image/jpeg",
      0.9
    );
  };

  // =========================================================
  // CLOSE
  // =========================================================

  const handleClose = () => {
    stopCamera();
    setCaptured(false);
    setCameraError("");

    if (onClose) {
      onClose();
    }
  };

  // =========================================================
  // RENDER
  // =========================================================

  if (!open) {
    return null;
  }

  return (
    <div
      className="face-verification-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="face-verification-title"
    >

      <div className="face-verification-modal">

        {/* ===================================================
            HEADER
            =================================================== */}

        <div className="face-verification-header">

          <div>
            <span className="face-verification-eyebrow">
              ATTENDANCE SECURITY
            </span>

            <h2 id="face-verification-title">
              Face Verification
            </h2>

            <p>
              Verify your identity before
              checking in.
            </p>
          </div>

          <button
            type="button"
            className="face-verification-close"
            onClick={handleClose}
            aria-label="Close face verification"
            title="Close"
          >
            ×
          </button>

        </div>


        {/* ===================================================
            EMPLOYEE
            =================================================== */}

        <div className="face-verification-employee">

          <div className="face-verification-employee-avatar">

            {employee?.name
              ?.charAt(0)
              .toUpperCase() || "E"}

          </div>

          <div>

            <strong>
              {employee?.name ||
                "Employee"}
            </strong>

            <span>
              EMP-{employee?.id || "—"}
            </span>

          </div>

        </div>


        {/* ===================================================
            CAMERA
            =================================================== */}

        <div className="face-verification-camera">

          {!cameraError && (
            <video
              ref={videoRef}
              className="face-verification-video"
              autoPlay
              muted
              playsInline
            />
          )}

          {cameraLoading && (
            <div className="face-verification-camera-state">

              <div className="face-verification-spinner"></div>

              <span>
                Starting camera...
              </span>

            </div>
          )}

          {cameraError && (
            <div className="face-verification-camera-state error">

              <div className="face-verification-error-icon">
                !
              </div>

              <strong>
                Camera unavailable
              </strong>

              <span>
                {cameraError}
              </span>

              <button
                type="button"
                className="face-verification-retry"
                onClick={handleRetry}
              >
                Try Again
              </button>

            </div>
          )}

          {!cameraLoading &&
            !cameraError && (
              <div className="face-verification-guide">

                <div className="face-verification-face-frame">
                  <span></span>
                </div>

                <p>
                  Position your face inside
                  the frame
                </p>

              </div>
            )}

        </div>


        {/* ===================================================
            SECURITY MESSAGE
            =================================================== */}

        <div className="face-verification-notice">

          <span className="face-verification-notice-icon">
            ✓
          </span>

          <div>
            <strong>
              Camera verification required
            </strong>

            <p>
              Keep your face clearly visible
              and look directly at the camera.
            </p>
          </div>

        </div>


        {/* ===================================================
            ACTIONS
            =================================================== */}

        <div className="face-verification-actions">

          <button
            type="button"
            className="face-verification-cancel"
            onClick={handleClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="face-verification-capture"
            disabled={
              cameraLoading ||
              Boolean(cameraError) ||
              captured
            }
            onClick={handleCapture}
          >
            {captured
              ? "Captured"
              : "Capture & Continue"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default FaceVerificationModal;