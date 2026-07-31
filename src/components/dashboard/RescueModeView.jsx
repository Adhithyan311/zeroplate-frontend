import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  Navigation,
  Clock,
  MapPin,
  ArrowLeft,
  PhoneCall,
  UserCheck,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";

import Button from "../common/Button";
import Badge from "../common/Badge";

import "./RescueModeView.css";

const sampleRescueRequests = [
  {
    id: "rescue-1",
    title: "Fresh Surplus Veg Meals",
    quantity: "25 Portions • 8.5 kg",
    location: "Grand Central Kitchen, Tech Park",
    distance: "1.2 km away",
    expiryTimer: "Expires in 35 mins",
    urgency: "HIGH",
    contact: "Anand R. (Kitchen Mgr)",
  },
  {
    id: "rescue-2",
    title: "Bakery & Bread Assortment",
    quantity: "15 Packs • 4.0 kg",
    location: "BakeHouse, Main Market",
    distance: "2.8 km away",
    expiryTimer: "Expires in 50 mins",
    urgency: "MEDIUM",
    contact: "Sara K. (Store Owner)",
  },
];

const sampleRescueStats = [
  {
    label: "Nearby Rescue Tasks",
    value: "3 Requests",
    icon: ShieldAlert,
    color: "rescue-stat-amber",
  },
  {
    label: "Active Deliveries",
    value: "1 In Progress",
    icon: Navigation,
    color: "rescue-stat-emerald",
  },
  {
    label: "Avg. Pickup Time",
    value: "14 mins",
    icon: Clock,
    color: "rescue-stat-sky",
  },
];

function RescueModeView({
  rescueRequests = sampleRescueRequests,
  rescueStats = sampleRescueStats,
  onDisableRescueMode,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="rescue-mode-view"
    >
      {/* ================= Hero Banner ================= */}

      <div className="rescue-hero">

        <div className="rescue-hero-background" />

        <div className="rescue-hero-content">

          <div className="rescue-hero-info">

            <div className="rescue-hero-icon-wrapper">

              <ShieldAlert className="rescue-hero-icon" />

            </div>

            <div>

              <span className="rescue-hero-badge">

                Rescue Mode Active

              </span>

              <h2 className="rescue-hero-title">

                Emergency Food Rescue Network

              </h2>

              <p className="rescue-hero-description">

                You're currently volunteering as an emergency rescue partner.
                Nearby requests requiring immediate pickup are shown below.

              </p>

            </div>

          </div>

          {onDisableRescueMode && (

            <Button
              variant="outline"
              size="md"
              icon={ArrowLeft}
              onClick={onDisableRescueMode}
              className="rescue-exit-button"
            >
              Exit Rescue Mode
            </Button>

          )}

        </div>

      </div>

      {/* ================= Statistics ================= */}

      <div className="rescue-stats-grid">

        {rescueStats.map((stat, index) => {

          const Icon = stat.icon;

          return (

            <Card
              key={index}
              padding="lg"
              className="rescue-stat-card"
            >

              <div className="rescue-stat-content">

                <div className={`rescue-stat-icon ${stat.color}`}>

                  <Icon className="rescue-stat-svg" />

                </div>

                <div>

                  <p className="rescue-stat-label">

                    {stat.label}

                  </p>

                  <h3 className="rescue-stat-value">

                    {stat.value}

                  </h3>

                </div>

              </div>

            </Card>

          );

        })}

      </div>

      {/* ================= Rescue Requests ================= */}

      <Card
        padding="lg"
        className="rescue-request-card"
      >

        <CardHeader
          className="rescue-request-header"
          action={
            <Badge variant="warning" dot>

              Emergency Priority

            </Badge>
          }
        >

          <CardTitle className="rescue-request-title">

            <ShieldAlert className="rescue-request-title-icon" />

            Nearby Emergency Pickup Requests

          </CardTitle>

        </CardHeader>

        <CardContent className="rescue-request-content">
                    {rescueRequests.map((req) => (

            <motion.div
              key={req.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="rescue-request-item"
            >

              <div className="rescue-request-layout">

                {/* Left Section */}

                <div className="rescue-request-details">

                  <div className="rescue-request-top">

                    <h3 className="rescue-request-name">

                      {req.title}

                    </h3>

                    <Badge
                      variant={
                        req.urgency === "HIGH"
                          ? "danger"
                          : "warning"
                      }
                      size="sm"
                    >
                      {req.expiryTimer}
                    </Badge>

                  </div>

                  <div className="rescue-request-info">

                    <div className="rescue-request-row">

                      <MapPin className="rescue-request-info-icon rescue-request-location-icon" />

                      <span>

                        {req.location}

                        <span className="rescue-request-distance">

                          • {req.distance}

                        </span>

                      </span>

                    </div>

                    <div className="rescue-request-row">

                      <PhoneCall className="rescue-request-info-icon" />

                      <span>

                        {req.contact}

                      </span>

                    </div>

                    <div className="rescue-request-quantity">

                      Quantity:

                      <span className="rescue-request-quantity-value">

                        {req.quantity}

                      </span>

                    </div>

                  </div>

                </div>

                {/* Right Section */}

                <div className="rescue-request-actions">

                  <Link to="/map">

                    <Button
                      variant="outline"
                      size="md"
                      icon={Navigation}
                    >
                      Navigate
                    </Button>

                  </Link>

                  <Button
                    variant="primary"
                    size="md"
                    icon={UserCheck}
                  >
                    Accept Request
                  </Button>

                </div>

              </div>

            </motion.div>

          ))}

        </CardContent>

      </Card>

    </motion.div>

  );
}

export default RescueModeView;