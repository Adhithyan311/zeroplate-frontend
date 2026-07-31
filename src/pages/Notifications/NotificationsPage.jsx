import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Check,
  CheckCircle2,
  Gift,
  Heart,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import Card, {
  CardContent,
} from "../../components/common/Card";

import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";

import "./NotificationsPage.css";

const defaultNotifications = [
  {
    id: 1,
    title: "Donation Accepted",
    message: "Kerala Food Bank accepted your donation of Veg Meals.",
    time: "2 mins ago",
    category: "Donations",
    unread: true,
    icon: Building2,
    iconBg: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 2,
    title: "Volunteer Picked Up Food",
    message: "Ramesh Kumar picked up 15 kg of surplus food for rescue.",
    time: "1 hour ago",
    category: "Donations",
    unread: true,
    icon: CheckCircle2,
    iconBg: "bg-sky-100 text-sky-700",
  },
  {
    id: 3,
    title: "Points Earned!",
    message: "You earned 50 Kindness XP for your recent donation.",
    time: "3 hours ago",
    category: "System",
    unread: false,
    icon: Gift,
    iconBg: "bg-amber-100 text-amber-700",
  },
  {
    id: 4,
    title: "Thank You Note",
    message: "Hope Foundation sent you a thank you message.",
    time: "5 hours ago",
    category: "Community",
    unread: false,
    icon: Heart,
    iconBg: "bg-pink-100 text-pink-700",
  },
];

function NotificationsPage({
  initialList = defaultNotifications,
}) {

  const [filter, setFilter] = useState("All");

  const [list, setList] = useState(initialList);

  const markAllRead = () => {

    setList(

      list.map((notification) => ({

        ...notification,

        unread: false,

      }))

    );

  };

  const filtered = list.filter((notification) => {

    if (filter === "Unread") {

      return notification.unread;

    }

    if (filter !== "All") {

      return notification.category === filter;

    }

    return true;

  });

  return (

    <DashboardLayout
      role="donor"
      roleTag="Donor"
    >

      <DashboardContainer
        maxWidth="max-w-4xl"
      >

        <div className="notifications-page">

          {/* ========================================== */}
          {/* Header */}
          {/* ========================================== */}

          <section className="page-header">

            <div className="page-header-content">

              <h1 className="page-title">

                Notifications

              </h1>

              <p className="page-description">

                Stay updated with your food rescues,
                NGO acceptances, and earned rewards.

              </p>

            </div>

            <Button
              variant="outline"
              size="sm"
              icon={Check}
              onClick={markAllRead}
              className="mark-read-button"
            >

              Mark All as Read

            </Button>

          </section>

          {/* ========================================== */}
          {/* Filter Tabs */}
          {/* ========================================== */}

          <section className="filter-section">

            <div className="filter-tabs">

              {[
                "All",
                "Unread",
                "Donations",
                "Community",
                "System",
              ].map((category) => (

                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`filter-tab ${
                    filter === category
                      ? "filter-tab-active"
                      : ""
                  }`}
                >

                  {category}

                </button>

              ))}

            </div>

          </section>

          {/* ========================================== */}
          {/* Notifications */}
          {/* ========================================== */}

          <Card
            padding="md"
            className="notifications-card"
          >

            <CardContent className="notifications-content">
                            {filtered.map((item) => {

                const Icon = item.icon;

                return (

                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`notification-item ${
                      item.unread
                        ? "notification-unread"
                        : ""
                    }`}
                  >

                    <div className="notification-left">

                      <div
                        className={`notification-icon ${item.iconBg}`}
                      >

                        <Icon className="notification-icon-svg" />

                      </div>

                      <div className="notification-details">

                        <div className="notification-title-row">

                          <h4 className="notification-title">

                            {item.title}

                          </h4>

                          {item.unread && (

                            <span className="unread-indicator" />

                          )}

                        </div>

                        <p className="notification-message">

                          {item.message}

                        </p>

                        <span className="notification-time">

                          {item.time}

                        </span>

                      </div>

                    </div>

                    <Badge
                      variant="neutral"
                      size="sm"
                      className="notification-category"
                    >

                      {item.category}

                    </Badge>

                  </motion.div>

                );

              })}

            </CardContent>

          </Card>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default NotificationsPage;