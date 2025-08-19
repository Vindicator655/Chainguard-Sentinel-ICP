import React, { useEffect, useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch notifications from backend
  useEffect(() => {
    fetch("/api/notifications")
      .then((res) => res.json())
      .then((data) => {
        setNotifications(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading notifications...</div>;

  return (
    <div className="notification-center">
      {notifications.map((n) => (
        <div className="notification" key={n._id}>
          <div className="notification-title">{n.title}</div>
          <div className="notification-message">{n.message}</div>
        </div>
      ))}
    </div>
  );
}

export default Notifications;