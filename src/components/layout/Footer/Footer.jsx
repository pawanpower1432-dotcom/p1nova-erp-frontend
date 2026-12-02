import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="erp-footer">
      <div className="erp-footer-content">
        <span className="erp-footer-brand">
          P1NOVA ERP
        </span>

        <span className="erp-footer-divider">•</span>

        <span className="erp-footer-copy">
          © 2026 P1NOVA . All rights reserved.
        </span>

        <span className="erp-footer-version">
          Version 1.0.0
        </span>
      </div>
    </footer>
  );
}

export default Footer;