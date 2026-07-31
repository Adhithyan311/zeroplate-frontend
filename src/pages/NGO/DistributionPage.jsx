import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Truck,
  Navigation,
  Building2,
  ShieldCheck,
  Clock3,
  Package,
  PackageCheck,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, {
  CardHeader,
  CardTitle,
} from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./DistributionPage.css";

const defaultDistributions = [
  {
    id: "DIS-101",
    destination: "Community Center Kadavanthra",
    mealsCount: "120 Meals",
    volunteer: "Arjun Kumar (Scooter)",
    status: "Delivered",
    statusLevel: "completed",
    eta: "10:15 AM",
    time: "Completed at 10:15 AM",
  },
  {
    id: "DIS-102",
    destination: "Anand Haven Orphanage",
    mealsCount: "80 Meals",
    volunteer: "Ramesh P. (Mini Van)",
    status: "En Route",
    statusLevel: "in_transit",
    eta: "11:30 AM",
    time: "ETA 11:30 AM",
  },
  {
    id: "DIS-103",
    destination: "St. Joseph Senior Care",
    mealsCount: "50 Meals",
    volunteer: "Sneha R. (Bike)",
    status: "Scheduled",
    statusLevel: "pending",
    eta: "01:00 PM",
    time: "Scheduled for 01:00 PM",
  },
];

function DistributionPage({
  distributionData = defaultDistributions,
}) {
  const [list] = useState(distributionData);

  return (
    <DashboardLayout role="ngo" roleTag="NGO Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="distribution-page">

          {/* ================= HEADER ================= */}

          <div className="distribution-header">

            <div className="distribution-title">

              <div className="distribution-icon">

                <Truck />

              </div>

              <div>

                <h1>
                  Distribution Management
                </h1>

                <p>
                  Track active delivery routes, volunteer dispatches and meal
                  fulfillment status across all beneficiaries.
                </p>

              </div>

            </div>

            <span className="today-badge">
              🚚 250 Meals Scheduled Today
            </span>

          </div>

          {/* ================= SUMMARY ================= */}

          <div className="distribution-stats">

            <Card className="stat-card">

              <div className="stat-card-content">

                <div>

                  <p className="stat-label">
                    Total Target Meals
                  </p>

                  <h3 className="stat-number">
                    250
                  </h3>

                </div>

                <div className="stat-icon blue">

                  <Package />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-card-content">

                <div>

                  <p className="stat-label">
                    Delivered Meals
                  </p>

                  <h3 className="stat-number green">
                    180
                  </h3>

                </div>

                <div className="stat-icon green">

                  <PackageCheck />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-card-content">

                <div>

                  <p className="stat-label">
                    Meals En Route
                  </p>

                  <h3 className="stat-number amber">
                    50
                  </h3>

                </div>

                <div className="stat-icon amber">

                  <Truck />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-card-content">

                <div>

                  <p className="stat-label">
                    Pending Dispatch
                  </p>

                  <h3 className="stat-number sky">
                    20
                  </h3>

                </div>

                <div className="stat-icon sky">

                  <Clock3 />

                </div>

              </div>

            </Card>

          </div>

          {/* ================= MAIN CONTENT ================= */}

          <div className="distribution-grid">

            {/* ================= LEFT PANEL ================= */}

            <div className="distribution-left">

              <Card className="distribution-card">

                <CardHeader className="distribution-card-header">

                  <CardTitle className="distribution-card-title">

                    <Truck className="title-icon" />

                    Live Dispatch Routes

                  </CardTitle>

                  <span className="active-badge">

                    {list.length} Active

                  </span>

                </CardHeader>

                <div className="routes-list">

                  {list.map((item) => (

                    <motion.div
                      key={item.id}
                      whileHover={{
                        y: -2,
                        transition: { duration: 0.18 },
                      }}
                      className="route-item"
                    >
                                            {/* ================= ROUTE HEADER ================= */}

                      <div className="route-top">

                        <div className="route-destination">

                          <div className="route-building-icon">

                            <Building2 />

                          </div>

                          <div>

                            <h4 className="route-name">
                              {item.destination}
                            </h4>

                            <p className="route-id">
                              Distribution ID : {item.id}
                            </p>

                          </div>

                        </div>

                        <span className={`status-badge ${item.statusLevel}`}>
                          {item.status}
                        </span>

                      </div>

                      {/* ================= ROUTE DETAILS ================= */}

                      <div className="route-details">

                        <div className="route-info-box">

                          <p className="route-info-label">
                            Volunteer
                          </p>

                          <p className="route-info-value">
                            {item.volunteer}
                          </p>

                        </div>

                        <div className="route-info-box">

                          <p className="route-info-label">
                            Meals
                          </p>

                          <p className="route-info-value meals">
                            {item.mealsCount}
                          </p>

                        </div>

                      </div>

                      {/* ================= ROUTE FOOTER ================= */}

                      <div className="route-footer">

                        <div className="route-time">

                          <Clock3 className="route-time-icon" />

                          <span>
                            {item.time}
                          </span>

                        </div>

                        <Button
                          size="sm"
                          variant="secondary"
                          className="route-button"
                        >
                          View Route
                        </Button>

                      </div>

                    </motion.div>

                  ))}

                </div>

              </Card>

            </div>

            {/* ================= RIGHT PANEL ================= */}

            <div className="distribution-right">

              <Card className="map-card">

                <CardHeader className="distribution-card-header">

                  <CardTitle className="distribution-card-title">

                    <Navigation className="title-icon" />

                    Live Tracking Map

                  </CardTitle>

                  <span className="gps-badge">
                    ● Live GPS
                  </span>

                </CardHeader>

                <div className="map-canvas">

                  <svg
                    className="map-svg"
                    viewBox="0 0 300 200"
                    fill="none"
                  >
                    <path
                      d="M30 150 Q80 50 150 100 T270 40"
                      stroke="#10B981"
                      strokeWidth="4"
                      strokeDasharray="8 8"
                      strokeLinecap="round"
                    />

                    <circle
                      cx="30"
                      cy="150"
                      r="10"
                      fill="#10B98122"
                    />

                    <circle
                      cx="30"
                      cy="150"
                      r="5"
                      fill="#10B981"
                    />

                    <circle
                      cx="150"
                      cy="100"
                      r="12"
                      fill="#F59E0B22"
                    />

                    <circle
                      cx="150"
                      cy="100"
                      r="6"
                      fill="#F59E0B"
                    />

                    <circle
                      cx="270"
                      cy="40"
                      r="12"
                      fill="#3B82F622"
                    />

                    <circle
                      cx="270"
                      cy="40"
                      r="6"
                      fill="#3B82F6"
                    />

                  </svg>

                  <div className="map-location-card">

                    <p className="map-location-label">
                      Current Route
                    </p>

                    <p className="map-location-value">
                      Anand Haven Orphanage
                    </p>

                  </div>

                  <div className="live-route-card">

                    <div className="live-route-header">

                      <div className="live-route-icon">

                        <ShieldCheck />

                      </div>

                      <div>

                        <h4 className="live-route-title">
                          Live Delivery Route Active
                        </h4>

                        <p className="live-route-description">
                          Arjun Kumar is approximately
                          <strong> 8 minutes </strong>
                          away from Anand Haven Orphanage.
                        </p>

                      </div>

                    </div>

                    <div className="live-stats">

                      <div className="live-stat">

                        <p className="live-stat-label">
                          ETA
                        </p>

                        <p className="live-stat-value">
                          8 Min
                        </p>

                      </div>

                      <div className="live-stat">

                        <p className="live-stat-label">
                          Meals
                        </p>

                        <p className="live-stat-value green">
                          80
                        </p>

                      </div>

                      <div className="live-stat">

                        <p className="live-stat-label">
                          Status
                        </p>

                        <p className="live-stat-value amber">
                          Moving
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              </Card>

            </div>

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>

  );
}

export default DistributionPage;