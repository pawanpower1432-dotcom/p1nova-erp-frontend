import React, {
  useEffect,
  useState,
} from "react";

import {
  FaceLivenessDetector,
} from "@aws-amplify/ui-react-liveness";

import "@aws-amplify/ui-react/styles.css";

import {
  getLivenessSession,
  getLivenessResult,
} from "../../services/faceService";

import "./FaceLivenessModal.css";


function FaceLivenessModal({
  open,
  onClose,
  onSuccess,
  onFailure,
}) {
  const [sessionId, setSessionId] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  /*
   * Create a fresh AWS Face Liveness
   * session every time the modal opens.
   */
  useEffect(() => {
    if (!open) {
      setSessionId(null);
      setError("");
      setLoading(false);

      return;
    }

    let active = true;

    const createSession = async () => {
      try {
        setLoading(true);
        setError("");
        setSessionId(null);

        const newSessionId =
          await getLivenessSession();

        if (!newSessionId) {
          throw new Error(
            "Unable to create Face Liveness session."
          );
        }

        if (active) {
          setSessionId(newSessionId);
        }
      } catch (err) {
        console.error(
          "Face Liveness session error:",
          err
        );

        if (active) {
          setError(
            err?.message ||
              "Unable to start face verification."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    createSession();

    return () => {
      active = false;
    };
  }, [open]);


  /*
   * AWS calls this after the live face
   * analysis has completed.
   *
   * The backend result is checked before
   * reporting success to the Profile page.
   */
  const handleAnalysisComplete =
    async () => {
      if (!sessionId || loading) {
        return;
      }

      try {
        setLoading(true);
        setError("");

        const result =
          await getLivenessResult(
            sessionId
          );

        console.log(
          "Face Liveness result:",
          result
        );

        const status = String(
          result?.status || ""
        ).toUpperCase();

        if (status === "SUCCEEDED") {
          onSuccess?.({
            sessionId,
            status,
            confidence:
              result?.confidence ?? null,
          });

          return;
        }

        throw new Error(
          "Face liveness verification failed."
        );
      } catch (err) {
        console.error(
          "Face Liveness result error:",
          err
        );

        const message =
          err?.message ||
          "Face verification failed. Please try again.";

        setError(message);

        onFailure?.(err);
      } finally {
        setLoading(false);
      }
    };


  /*
   * Handles errors reported directly
   * by the AWS FaceLivenessDetector.
   */
  const handleLivenessError =
    (err) => {
      console.error(
        "AWS Face Liveness error:",
        err
      );

      const message =
        "Face verification could not be completed. Please try again.";

      setError(message);

      onFailure?.(err);
    };


  /*
   * Prevent closing while the verification
   * process is still active.
   */
  const handleClose = () => {
    if (loading) {
      return;
    }

    onClose?.();
  };


  /*
   * Do not render anything when the modal
   * is closed.
   */
  if (!open) {
    return null;
  }


  return (
    <div
      className="face-liveness-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="face-liveness-title"
    >

      <div className="face-liveness-modal">

        {/* =================================================
            HEADER
            ================================================= */}

        <header className="face-liveness-header">

          <div className="face-liveness-title-section">

            <div
              className="face-liveness-icon"
              aria-hidden="true"
            >
              <span>◉</span>
            </div>


            <div className="face-liveness-title-content">

              <div className="face-liveness-title-row">

                <h2 id="face-liveness-title">
                  Face Verification
                </h2>


                <span className="face-liveness-security-badge">
                  <span>✓</span>
                  Secure
                </span>

              </div>


              <p>
                Complete the live face verification
                to securely continue.
              </p>

            </div>

          </div>


          <button
            type="button"
            className="face-liveness-close"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close face verification"
            title={
              loading
                ? "Verification in progress"
                : "Close"
            }
          >
            ×
          </button>

        </header>


        {/* =================================================
            BODY
            ================================================= */}

        <main className="face-liveness-body">

          {/* ---------------------------------------------
              SESSION LOADING
              --------------------------------------------- */}

          {loading && !sessionId && (
            <div className="face-liveness-loading">

              <div className="face-liveness-loading-card">

                <div
                  className="face-liveness-spinner"
                  aria-hidden="true"
                />

                <h3>
                  Preparing verification
                </h3>

                <p>
                  Creating a secure liveness
                  session. Please wait...
                </p>

              </div>

            </div>
          )}


          {/* ---------------------------------------------
              ERROR STATE
              --------------------------------------------- */}

          {error && (
            <div
              className="face-liveness-error"
              role="alert"
              aria-live="assertive"
            >

              <div
                className="face-liveness-error-icon"
                aria-hidden="true"
              >
                !
              </div>


              <h3>
                Verification Failed
              </h3>


              <p>
                {error}
              </p>


              <button
                type="button"
                className="face-liveness-error-button"
                onClick={handleClose}
                disabled={loading}
              >
                Close
              </button>

            </div>
          )}


          {/* ---------------------------------------------
              AWS FACE LIVENESS DETECTOR
              --------------------------------------------- */}

          {sessionId && !error && (
            <div className="face-liveness-detector-wrapper">

              <div className="face-liveness-detector">

                <div className="face-liveness-detector-heading">

                  <div>

                    <strong>
                      Live verification
                    </strong>

                    <span>
                      Follow the on-screen instructions
                    </span>

                  </div>


                  <span className="face-liveness-live-indicator">

                    <i />

                    Live

                  </span>

                </div>


                <div className="face-liveness-camera-area">

                  <FaceLivenessDetector
                    sessionId={sessionId}
                    region="ap-south-1"
                    onAnalysisComplete={
                      handleAnalysisComplete
                    }
                    onError={
                      handleLivenessError
                    }
                  />

                </div>

              </div>

            </div>
          )}

        </main>


        {/* =================================================
            FOOTER
            ================================================= */}

        {!sessionId &&
          !error &&
          !loading && (
            <footer className="face-liveness-footer">

              <span>
                Secure biometric verification
              </span>

            </footer>
          )}

      </div>

    </div>
  );
}


export default FaceLivenessModal;