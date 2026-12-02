import React from "react";

import "./NotificationSummary.css";


function NotificationSummary({
  totalNotifications,
  unreadNotifications,
  readNotifications,
}) {

  return (

    <div className="notification-summary">

      {/* TOTAL */}

      <div className="notification-summary-card">

        <span className="notification-summary-label">
          Total Notifications
        </span>

        <strong>
          {totalNotifications}
        </strong>

        <small>
          System notifications
        </small>

      </div>


      {/* UNREAD */}

      <div className="notification-summary-card">

        <span className="notification-summary-label">
          Unread
        </span>

        <strong>
          {unreadNotifications}
        </strong>

        <small>
          Awaiting attention
        </small>

      </div>


      {/* READ */}

      <div className="notification-summary-card">

        <span className="notification-summary-label">
          Read
        </span>

        <strong>
          {readNotifications}
        </strong>

        <small>
          Already viewed
        </small>

      </div>

    </div>

  );

}


export default NotificationSummary;