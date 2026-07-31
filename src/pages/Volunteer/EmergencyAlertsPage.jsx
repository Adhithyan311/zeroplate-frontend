import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  Clock,
  MapPin,
  Filter,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./EmergencyAlertsPage.css";

const initialAlerts = [
  {
    id: "ALT-101",
    title: "150 Cooked Meals Expiring in 30 Mins",
    donor: "Kerala Food Bank",
    location: "Vyttila, Kochi",
    distance: "1.8 km",
    distanceKm: 1.8,
    expiresIn: "Expires in 28 mins",
    priority: "High Priority",
    priorityLevel: "high",
    rewardPoints: 180,
    type: "Food Expiry",
    isMostUrgent: true,
  },
  {
    id: "ALT-102",
    title: "Fresh Fruit Crates Urgent Pickup",
    donor: "Kaloor Wholesale Market",
    location: "Kaloor, Kochi",
    distance: "2.3 km",
    distanceKm: 2.3,
    expiresIn: "Expires in 45 mins",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 120,
    type: "Nearby Rescue",
  },
  {
    id: "ALT-103",
    title: "Wedding Event Excess Meals (200 Packs)",
    donor: "Grand Convention Center",
    location: "Kakkanad, Kochi",
    distance: "3.5 km",
    distanceKm: 3.5,
    expiresIn: "Expires in 1 hour",
    priority: "High Priority",
    priorityLevel: "high",
    rewardPoints: 200,
    type: "Priority Mission",
  },
  {
    id: "ALT-104",
    title: "Bakery Pastries & Bread Boxes (40 Packs)",
    donor: "Panampilly Bakery",
    location: "Panampilly Nagar, Kochi",
    distance: "4.1 km",
    distanceKm: 4.1,
    expiresIn: "Expires in 1.5 hours",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 90,
    type: "Food Expiry",
  },
];

function EmergencyAlertsPage() {
  const [alertsList, setAlertsList] =
    useState(initialAlerts);

  const [filterPriority, setFilterPriority] =
    useState("All");

  const [filterType, setFilterType] =
    useState("All");

  const [acceptedIds, setAcceptedIds] =
    useState({});

  const handleDismiss = (id) => {
    setAlertsList((prev) =>
      prev.filter((a) => a.id !== id)
    );
  };

  const handleAccept = (id) => {
    setAcceptedIds((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const filteredAlerts = alertsList.filter((a) => {
    const matchesPriority =
      filterPriority === "All" ||
      a.priorityLevel === filterPriority;

    const matchesType =
      filterType === "All" ||
      a.type === filterType;

    return matchesPriority && matchesType;
  });

  return (
    <DashboardLayout
      role="volunteer"
      roleTag="Volunteer Portal"
    >
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="emergency-alerts-page">

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <section className="alerts-header">

            <div className="alerts-header-content">

              <h1 className="alerts-title">

                <ShieldAlert className="alerts-title-icon" />

                <span>Emergency Alerts</span>

              </h1>

              <p className="alerts-description">

                High-priority food rescue notifications
                requiring instant response.

              </p>

            </div>

            <div className="alerts-count-wrapper">

              <span className="alerts-count-badge">

                {filteredAlerts.length} Active Alerts

              </span>

            </div>

          </section>

          {/* ================================= */}
          {/* Filters */}
          {/* ================================= */}

          <Card className="alerts-filter-card">

            <div className="alerts-filter-container">

              <div className="alerts-filter-group">

                <div className="alerts-filter-label">

                  <Filter className="alerts-filter-icon" />

                  <span>Filter Alerts:</span>

                </div>

                <select
                  value={filterPriority}
                  onChange={(e) =>
                    setFilterPriority(e.target.value)
                  }
                  className="alerts-filter-select"
                >

                  <option value="All">
                    All Priorities
                  </option>

                  <option value="high">
                    High Priority
                  </option>

                  <option value="medium">
                    Medium Priority
                  </option>

                </select>

                <select
                  value={filterType}
                  onChange={(e) =>
                    setFilterType(e.target.value)
                  }
                  className="alerts-filter-select"
                >

                  <option value="All">
                    All Types
                  </option>

                  <option value="Food Expiry">
                    Food Expiry
                  </option>

                  <option value="Nearby Rescue">
                    Nearby Rescue
                  </option>

                  <option value="Priority Mission">
                    Priority Mission
                  </option>

                </select>

              </div>

              <span className="alerts-live-status">

                Auto-refreshing live rescue feed

              </span>

            </div>

          </Card>

          {/* ================================= */}
          {/* Alerts List */}
          {/* ================================= */}

          {filteredAlerts.length === 0 ? (

            <Card className="alerts-empty-card">

              No emergency alerts matching your
              selected filters. All clear!

            </Card>

          ) : (

            <section className="alerts-list">

              <AnimatePresence>

                {filteredAlerts.map((alert) => {

                  const isAccepted =
                    acceptedIds[alert.id];

                  const isHigh =
                    alert.priorityLevel === "high";

                  return (

                    <motion.div
                      key={alert.id}
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        x: -100,
                      }}
                      whileHover={{
                        y: -2,
                      }}
                      className={`alert-card ${
                        isHigh
                          ? "alert-card-high"
                          : "alert-card-medium"
                      } ${
                        alert.isMostUrgent
                          ? "alert-card-urgent"
                          : ""
                      }`}
                    >
                                            <div className="alert-content">

                        {/* ============================== */}
                        {/* Alert Badges */}
                        {/* ============================== */}

                        <div className="alert-badges">

                          <span
                            className={`alert-priority-badge ${
                              isHigh
                                ? "priority-high"
                                : "priority-medium"
                            }`}
                          >

                            {alert.priority}

                          </span>

                          <span className="alert-type-badge">

                            {alert.type}

                          </span>

                          <span className="alert-reward-badge">

                            +{alert.rewardPoints} pts

                          </span>

                        </div>

                        {/* ============================== */}
                        {/* Alert Title */}
                        {/* ============================== */}

                        <h3 className="alert-title">

                          {alert.title}

                        </h3>

                        {/* ============================== */}
                        {/* Alert Details */}
                        {/* ============================== */}

                        <div className="alert-details">

                          <span className="alert-expiry">

                            <Clock className="alert-detail-icon" />

                            {alert.expiresIn}

                          </span>

                          <span className="alert-divider">

                            •

                          </span>

                          <span className="alert-location">

                            <MapPin className="alert-detail-icon location-icon" />

                            {alert.donor}
                            {" "}
                            (
                            {alert.location}
                            {" • "}
                            {alert.distance}
                            )

                          </span>

                        </div>

                      </div>

                      {/* ============================== */}
                      {/* Actions */}
                      {/* ============================== */}

                      <div className="alert-actions">

                        <button
                          onClick={() =>
                            handleDismiss(alert.id)
                          }
                          className="dismiss-button"
                        >

                          <XCircle className="dismiss-icon" />

                          <span>

                            Dismiss

                          </span>

                        </button>

                        <Button
                          variant={
                            isAccepted
                              ? "secondary"
                              : "primary"
                          }
                          size="md"
                          disabled={isAccepted}
                          onClick={() =>
                            handleAccept(alert.id)
                          }
                          icon={
                            isAccepted
                              ? CheckCircle2
                              : undefined
                          }
                          className={`accept-alert-button ${
                            isAccepted
                              ? "accept-alert-success"
                              : "accept-alert-primary"
                          }`}
                        >

                          {isAccepted
                            ? "Accepted"
                            : "Accept Emergency"}

                        </Button>

                      </div>

                    </motion.div>

                  );

                })}

              </AnimatePresence>

            </section>

          )}

        </div>
              </DashboardContainer>
    </DashboardLayout>
  );
}

export default EmergencyAlertsPage;