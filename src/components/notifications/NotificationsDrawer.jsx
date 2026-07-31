import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  X,
  CheckCheck,
  Package,
  Truck,
  Building2,
  Megaphone,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import Button from "../common/Button";

import "./NotificationsDrawer.css";

const defaultNotifications = [
  {
    id: "NOTIF-101",
    type: "donation_update",
    title: "Donation Picked Up!",
    description:
      "180 Cooked Buffet Meals from Grand Palace Hotel has been picked up by Arjun Kumar.",
    timestamp: "10m ago",
    read: false,
    category: "Missions",
  },
  {
    id: "NOTIF-102",
    type: "mission_assigned",
    title: "New High Priority Mission Nearby",
    description:
      "Cooked Meals Pickup (2.4 km away, expires in 45 mins). Accept now to claim +120 pts.",
    timestamp: "25m ago",
    read: false,
    category: "Missions",
  },
  {
    id: "NOTIF-103",
    type: "ai_recommendation",
    title: "AI Surplus Prediction",
    description:
      "High surplus spike predicted in Central District tomorrow evening between 6 PM - 9 PM.",
    timestamp: "1h ago",
    read: false,
    category: "System",
  },
  {
    id: "NOTIF-104",
    type: "ngo_request",
    title: "New NGO Verification Pending",
    description:
      "Hope Welfare Trust has submitted verification licenses for platform approval.",
    timestamp: "2h ago",
    read: true,
    category: "System",
  },
  {
    id: "NOTIF-105",
    type: "mission_completed",
    title: "Mission #M-101 Completed",
    description:
      "120 meals delivered to Community Center Kadavanthra. 120 reward points credited!",
    timestamp: "3h ago",
    read: true,
    category: "Missions",
  },
  {
    id: "NOTIF-106",
    type: "system_announcement",
    title: "Scheduled Maintenance Announcement",
    description:
      "ZeroPlate AI platform will undergo 15 mins maintenance tonight at 2:00 AM IST.",
    timestamp: "5h ago",
    read: true,
    category: "System",
  },
];

function NotificationsDrawer({
  isOpen = false,
  onClose,
  notificationsData = defaultNotifications,
  onMarkAsRead,
  onMarkAllRead,
}) {
  const [notifications, setNotifications] =
    useState(notificationsData);

  const [filterTab, setFilterTab] =
    useState("All");

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, read: true }
          : n
      )
    );

    if (onMarkAsRead) onMarkAsRead(id);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({
        ...n,
        read: true,
      }))
    );

    if (onMarkAllRead) onMarkAllRead();
  };

  const unreadCount =
    notifications.filter((n) => !n.read).length;

  const filteredNotifications =
    notifications.filter((n) => {
      if (filterTab === "Unread") return !n.read;
      if (filterTab === "Missions")
        return n.category === "Missions";
      if (filterTab === "System")
        return n.category === "System";
      return true;
    });

  const getNotificationIcon = (type) => {
    switch (type) {
      case "donation_update":
        return (
          <Package className="notification-icon-svg donation" />
        );

      case "mission_assigned":
        return (
          <Truck className="notification-icon-svg mission" />
        );

      case "mission_completed":
        return (
          <CheckCircle2 className="notification-icon-svg completed" />
        );

      case "ngo_request":
        return (
          <Building2 className="notification-icon-svg ngo" />
        );

      case "ai_recommendation":
        return (
          <Sparkles className="notification-icon-svg ai" />
        );

      case "system_announcement":
      default:
        return (
          <Megaphone className="notification-icon-svg announcement" />
        );
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "donation_update":
      case "mission_completed":
        return "notification-color-emerald";

      case "mission_assigned":
        return "notification-color-amber";

      case "ngo_request":
        return "notification-color-sky";

      case "ai_recommendation":
        return "notification-color-purple";

      case "system_announcement":
      default:
        return "notification-color-rose";
    }
  };

  return (
    <AnimatePresence>

      {isOpen && (
        <>          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="notifications-backdrop"
          />

          {/* Drawer */}

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 260,
            }}
            className="notifications-drawer"
          >

            {/* Header */}

            <div className="notifications-header">

              <div className="notifications-header-left">

                <div className="notifications-bell">

                  <Bell className="notifications-bell-icon" />

                </div>

                <div>

                  <h2 className="notifications-title">
                    Notifications
                  </h2>

                  <span className="notifications-subtitle">
                    {unreadCount > 0
                      ? `${unreadCount} unread alerts`
                      : "All caught up"}
                  </span>

                </div>

              </div>

              <div className="notifications-header-actions">

                {unreadCount > 0 && (

                  <button
                    onClick={handleMarkAllRead}
                    className="notifications-mark-all"
                    title="Mark all as read"
                  >

                    <CheckCheck className="notifications-mark-all-icon" />

                    <span className="notifications-mark-all-text">
                      Mark all read
                    </span>

                  </button>

                )}

                <button
                  onClick={onClose}
                  className="notifications-close"
                  aria-label="Close notifications"
                >

                  <X className="notifications-close-icon" />

                </button>

              </div>

            </div>

            {/* Filter Tabs */}

            <div className="notifications-tabs">

              {["All", "Unread", "Missions", "System"].map((tab) => (

                <button
                  key={tab}
                  onClick={() => setFilterTab(tab)}
                  className={`notifications-tab ${
                    filterTab === tab
                      ? "notifications-tab-active"
                      : ""
                  }`}
                >

                  {tab}

                </button>

              ))}

            </div>

            {/* Content */}

            <div className="notifications-content">

              {filteredNotifications.length === 0 ? (

                <div className="notifications-empty">

                  <Bell className="notifications-empty-icon" />

                  <p className="notifications-empty-title">
                    No notifications found
                  </p>

                  <p className="notifications-empty-description">
                    All caught up! Check back later for new rescue updates.
                  </p>

                </div>

              ) : (

                filteredNotifications.map((n) => (

                  <motion.div
                    key={n.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => handleMarkRead(n.id)}
                    className={`notification-card ${
                      !n.read
                        ? "notification-card-unread"
                        : "notification-card-read"
                    }`}
                  >

                    <div
                      className={`notification-icon ${getNotificationColor(
                        n.type
                      )}`}
                    >

                      {getNotificationIcon(n.type)}

                    </div>

                    <div className="notification-content">
                                            <div className="notification-top">

                        <h4
                          className={`notification-title ${
                            !n.read
                              ? "notification-title-unread"
                              : "notification-title-read"
                          }`}
                        >
                          {n.title}
                        </h4>

                        <span className="notification-time">
                          {n.timestamp}
                        </span>

                      </div>

                      <p className="notification-description">
                        {n.description}
                      </p>

                      {!n.read && (

                        <span
                          className="notification-unread-dot"
                          title="Unread notification"
                        />

                      )}

                    </div>

                  </motion.div>

                ))

              )}

            </div>

          </motion.aside>

        </>

      )}

    </AnimatePresence>
  );
}

export default NotificationsDrawer;