import React, { useEffect, useState } from "react";

const API_NOTIFICATIONS = "/api/notifications";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    const res = await fetch(API_NOTIFICATIONS);
    const data = await res.json();
    setNotifications(data);
  };

  const deleteNotification = async (id) => {
    await fetch(`${API_NOTIFICATIONS}/${id}`, { method: "DELETE" });
    setNotifications((prev) => prev.filter((n) => n._id !== id));
  };

  const addNotification = async (title, message) => {
    await fetch(API_NOTIFICATIONS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, message }),
    });
    loadNotifications();
  };

  useEffect(() => {
    loadNotifications();
    // Demo notification after 3s
    const timer = setTimeout(() => {
      addNotification("Hackathon Update", "Your backend is now live 🚀");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="notification-center">
      {notifications.map((n) => (
        <div className="notification show" key={n._id}>
          <div className="notification-icon"><i className="fas fa-bell"></i></div>
          <div className="notification-content">
            <div className="notification-title">{n.title}</div>
            <div className="notification-message">{n.message}</div>
          </div>
          <div className="notification-close" onClick={() => deleteNotification(n._id)}>&times;</div>
        </div>
      ))}
    </div>
  );
}

export default Notifications;