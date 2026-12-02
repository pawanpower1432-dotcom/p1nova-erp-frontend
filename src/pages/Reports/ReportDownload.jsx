import React, {
  useState,
} from "react";

import "./ReportDownload.css";


const BASE_URL =
  "http://localhost:8080/api/reports/download";


function ReportDownload({
  reportType,
}) {


  /* =========================================================
     STATE
  ========================================================= */

  const [downloading, setDownloading] =
    useState(false);

  const [downloadType, setDownloadType] =
    useState("");


  /* =========================================================
     REPORT CONFIGURATION
  ========================================================= */

  const reportNames = {

    employees: "employee",

    attendance: "attendance",

    leaves: "leave",

    payroll: "payroll",

  };


  /* =========================================================
     GET ACCESS TOKEN
  ========================================================= */

  const getAccessToken = () => {

    const token =
      localStorage.getItem(
        "accessToken"
      );

    if (!token) {

      throw new Error(
        "Authentication required. Please login again."
      );

    }

    return token;

  };


  /* =========================================================
     DOWNLOAD FILE
  ========================================================= */

  const downloadFile = async (
    type
  ) => {

    if (downloading) {
      return;
    }


    const reportName =
      reportNames[reportType];


    if (!reportName) {

      console.error(
        "Invalid report type:",
        reportType
      );

      return;

    }


    try {

      setDownloading(true);
      setDownloadType(type);


      const token =
        getAccessToken();


      const response =
        await fetch(
          `${BASE_URL}/${reportName}/${type}`,
          {
            method: "GET",

            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );


      if (!response.ok) {

        const errorText =
          await response.text();

        throw new Error(
          errorText ||
          `Download failed (${response.status})`
        );

      }


      const blob =
        await response.blob();


      if (!blob.size) {

        throw new Error(
          "The downloaded file is empty."
        );

      }


      /* =====================================================
         FILE NAME
      ===================================================== */

      const extension =
        type === "pdf"
          ? "pdf"
          : "xlsx";


      const fileName =
        `${reportName}-report.${extension}`;


      /* =====================================================
         CREATE DOWNLOAD
      ===================================================== */

      const url =
        window.URL.createObjectURL(
          blob
        );


      const anchor =
        document.createElement(
          "a"
        );


      anchor.href = url;

      anchor.download =
        fileName;

      document.body.appendChild(
        anchor
      );

      anchor.click();


      anchor.remove();


      window.URL.revokeObjectURL(
        url
      );


    } catch (error) {

      console.error(
        "Report download error:",
        error
      );


      window.alert(
        error?.message ||
        "Unable to download report."
      );


    } finally {

      setDownloading(false);

      setDownloadType("");

    }

  };


  /* =========================================================
     INVALID REPORT
  ========================================================= */

  if (!reportNames[reportType]) {

    return null;

  }


  /* =========================================================
     RENDER
  ========================================================= */

  return (

    <div className="report-download">


      {/* =====================================================
          PDF
      ===================================================== */}

      <button
        type="button"
        className="report-download-button report-download-pdf"
        onClick={() =>
          downloadFile("pdf")
        }
        disabled={downloading}
        title="Download PDF"
      >

        {downloading &&
        downloadType === "pdf" ? (

          <span className="report-download-spinner" />

        ) : (

          <span className="report-download-icon">
            PDF
          </span>

        )}

        <span className="report-download-text">
          {downloading &&
          downloadType === "pdf"
            ? "Downloading..."
            : "PDF"}
        </span>

      </button>


      {/* =====================================================
          EXCEL
      ===================================================== */}

      <button
        type="button"
        className="report-download-button report-download-excel"
        onClick={() =>
          downloadFile("excel")
        }
        disabled={downloading}
        title="Download Excel"
      >

        {downloading &&
        downloadType === "excel" ? (

          <span className="report-download-spinner" />

        ) : (

          <span className="report-download-icon">
            XLS
          </span>

        )}

        <span className="report-download-text">
          {downloading &&
          downloadType === "excel"
            ? "Downloading..."
            : "Excel"}
        </span>

      </button>


    </div>

  );

}


export default ReportDownload;