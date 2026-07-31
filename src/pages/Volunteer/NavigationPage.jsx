import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Navigation,
  MapPin,
  Bike,
  Volume2,
  Phone,
  AlertTriangle,
  Layers,
  ShieldCheck,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./NavigationPage.css";

function NavigationPage() {
  const [isVoiceActive, setIsVoiceActive] = useState(true);
  const [trafficLayer, setTrafficLayer] = useState(true);
  const [stopCompleted, setStopCompleted] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const routeDetails = {
    currentMission: "Cooked Meals Pickup (150 Meals)",
    pickupName: "Kerala Food Bank",
    pickupAddress: "MG Road, North End, Kochi",
    pickupContact: "+91 98765 43210 (Ramesh K.)",
    dropName: "Community Shelter",
    dropAddress: "Kadavanthra, Kochi, Kerala",
    dropContact: "+91 98123 45678 (Sister Anupa)",
    distance: "6.2 km",
    eta: "22 min",
    traffic: "Light Traffic",
    vehicle: "Electric Scooter (EV-04)",
    speed: "28 km/h",
    currentStop: "Kerala Food Bank (Pickup)",
    nextStop: "Community Center (Drop-off)",
  };

  return (
    <DashboardLayout role="volunteer" roleTag="Volunteer Portal">
      <DashboardContainer maxWidth="max-w-7xl">
        <div className="navigation-page">

          {/* Header */}

          <div className="navigation-header">

            <div>

              <h1 className="navigation-title">

                <Navigation className="navigation-title-icon" />

                <span>Live Navigation</span>

              </h1>

              <p className="navigation-description">

                Follow the optimal route to complete your active rescue mission.

              </p>

            </div>

            <div className="navigation-header-status">

              <span className="navigation-gps-pill">

                <span className="navigation-gps-dot" />

                <span>GPS Live Signal: Strong</span>

              </span>

            </div>

          </div>

          {/* ====================================================== */}
          {/* Live Navigation Map */}
          {/* ====================================================== */}

          <Card className="navigation-map-card">

            <div className="navigation-map-grid" />

            <svg
              className="navigation-map-svg"
              xmlns="http://www.w3.org/2000/svg"
            >

              <defs>

                <linearGradient
                  id="navGlowGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >

                  <stop offset="0%" stopColor="#10b981" />

                  <stop offset="50%" stopColor="#06b6d4" />

                  <stop offset="100%" stopColor="#3b82f6" />

                </linearGradient>

              </defs>

              <path
                d="M 50 280 C 150 150, 300 250, 480 140 C 650 40, 800 200, 950 120"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
                strokeLinecap="round"
              />

              <path
                d="M 50 280 C 150 150, 300 250, 480 140 C 650 40, 800 200, 950 120"
                fill="none"
                stroke="#334155"
                strokeWidth="6"
                strokeLinecap="round"
              />

              <path
                d="M 120 230 C 220 120, 340 210, 480 140 C 580 90, 700 160, 820 130"
                fill="none"
                stroke="url(#navGlowGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="10 5"
                className="navigation-active-route"
              />

            </svg>

            {/* Floating Controls */}

            <div className="navigation-floating-top">

              <div className="navigation-vehicle-pill">

                <Bike className="navigation-vehicle-icon" />

                <span className="navigation-vehicle-name">

                  {routeDetails.vehicle}

                </span>

                <span className="navigation-vehicle-speed">

                  • {routeDetails.speed}

                </span>

              </div>

              <div className="navigation-floating-actions">

                <button
                  onClick={() =>
                    setIsVoiceActive(!isVoiceActive)
                  }
                  title="Toggle Voice Navigation"
                  className={`navigation-action-button ${
                    isVoiceActive
                      ? "navigation-action-voice-active"
                      : "navigation-action-inactive"
                  }`}
                >

                  <Volume2 className="navigation-action-icon" />

                </button>

                <button
                  onClick={() =>
                    setTrafficLayer(!trafficLayer)
                  }
                  title="Toggle Traffic Layer"
                  className={`navigation-action-button ${
                    trafficLayer
                      ? "navigation-action-traffic-active"
                      : "navigation-action-inactive"
                  }`}
                >

                  <Layers className="navigation-action-icon" />

                </button>

              </div>

            </div>

            {/* Map Pins */}

            <div className="navigation-map-pins">

              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="navigation-pin"
              >

                <div className="navigation-pin-label navigation-pin-pickup">

                  <MapPin className="navigation-pin-icon" />

                  <span>

                    Pickup: {routeDetails.pickupName}

                  </span>

                </div>

                <div className="navigation-pin-arrow navigation-pin-arrow-pickup" />

              </motion.div>

              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                }}
                className="navigation-pin"
              >

                <div className="navigation-pin-label navigation-pin-drop">

                  <Navigation className="navigation-pin-icon navigation-pin-bounce" />

                  <span>

                    Drop-off: {routeDetails.dropName}

                  </span>

                </div>

                <div className="navigation-pin-arrow navigation-pin-arrow-drop" />

              </motion.div>

            </div>

            {/* Bottom Route Info */}

            <div className="navigation-route-strip">

              <div className="navigation-route-stats">

                <div className="navigation-route-stat">

                  <span className="navigation-route-label">

                    Distance Left

                  </span>

                  <span className="navigation-route-value">

                    {routeDetails.distance}

                  </span>

                </div>

                <div className="navigation-divider" />

                <div className="navigation-route-stat">

                  <span className="navigation-route-label">

                    ETA

                  </span>

                  <span className="navigation-route-eta">

                    {routeDetails.eta}

                  </span>

                </div>

                <div className="navigation-divider" />

                <div className="navigation-route-stat">

                  <span className="navigation-route-label">

                    Traffic

                  </span>

                  <span className="navigation-route-traffic">

                    {routeDetails.traffic}

                  </span>

                </div>

              </div>

              <div className="navigation-route-actions">

                <button
                  onClick={() =>
                    alert(
                      `Calling ${routeDetails.pickupContact}...`
                    )
                  }
                  className="navigation-call-button"
                >

                  <Phone className="navigation-call-icon" />

                  <span>Call Pickup</span>

                </button>

                <Button
                  variant="primary"
                  size="md"
                  onClick={() =>
                    setStopCompleted(true)
                  }
                  disabled={stopCompleted}
                  className={`navigation-complete-button ${
                    stopCompleted
                      ? "navigation-complete-success"
                      : "navigation-complete-active"
                  }`}
                >

                  {stopCompleted
                    ? "Stop Completed ✓"
                    : "Mark Stop Completed"}

                </Button>

              </div>

            </div>

          </Card>

          {/* ====================================================== */}
          {/* Route Detail Cards */}
          {/* ====================================================== */}

          <div className="navigation-details-grid">

            {/* Pickup Card */}

            <Card className="navigation-detail-card">

              <div className="navigation-card-header">

                <span className="navigation-stop-badge navigation-stop-pickup">

                  Stop 1 • Pickup Point

                </span>

                <span className="navigation-stop-time">

                  09:30 AM ETA

                </span>

              </div>

              <h4 className="navigation-stop-title">

                {routeDetails.pickupName}

              </h4>

              <p className="navigation-stop-address">
                                {routeDetails.pickupAddress}

              </p>

              <p className="navigation-stop-contact">

                Contact: {routeDetails.pickupContact}

              </p>

              <div className="navigation-card-footer">

                <span className="navigation-load-info">

                  Load: 150 Meal Boxes (25 kg)

                </span>

                <button
                  onClick={() =>
                    setReportModalOpen(true)
                  }
                  className="navigation-report-button"
                >

                  <AlertTriangle className="navigation-report-icon" />

                  <span>Report Delay</span>

                </button>

              </div>

            </Card>

            {/* ========================================= */}
            {/* Drop-off Card */}
            {/* ========================================= */}

            <Card className="navigation-detail-card">

              <div className="navigation-card-header">

                <span className="navigation-stop-badge navigation-stop-drop">

                  Stop 2 • Drop-off Location

                </span>

                <span className="navigation-stop-time">

                  10:15 AM ETA

                </span>

              </div>

              <h4 className="navigation-stop-title">

                {routeDetails.dropName}

              </h4>

              <p className="navigation-stop-address">

                {routeDetails.dropAddress}

              </p>

              <p className="navigation-stop-contact">

                Contact: {routeDetails.dropContact}

              </p>

              <div className="navigation-card-footer">

                <span className="navigation-recipient">

                  Recipient: Destitute Shelter

                </span>

                <span className="navigation-verified-badge">

                  <ShieldCheck className="navigation-verified-icon" />

                  <span>Verified NGO</span>

                </span>

              </div>

            </Card>

          </div>

          {/* ========================================= */}
          {/* Delay Reporting Modal */}
          {/* ========================================= */}

          {reportModalOpen && (

            <div className="navigation-modal-overlay">

              <motion.div
                initial={{
                  scale: 0.95,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                className="navigation-modal"
              >

                <div className="navigation-modal-header">

                  <AlertTriangle className="navigation-modal-warning-icon" />

                  <h3 className="navigation-modal-title">

                    Report Traffic / Delay

                  </h3>

                </div>

                <p className="navigation-modal-description">

                  Select the reason for delay to update the NGO and ETA
                  algorithm.

                </p>

                <select className="navigation-delay-select">

                  <option>

                    Heavy Traffic Congestion (+10 mins)

                  </option>

                  <option>

                    Vehicle Technical Maintenance (+15 mins)

                  </option>

                  <option>

                    Severe Weather / Rain (+12 mins)

                  </option>

                  <option>

                    Pickup Delay at Donor Location (+10 mins)

                  </option>

                </select>

                <div className="navigation-modal-actions">                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setReportModalOpen(false)
                    }
                  >

                    Cancel

                  </Button>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      alert("Traffic delay logged. ETA updated!");
                      setReportModalOpen(false);
                    }}
                    className="navigation-submit-button"
                  >

                    Submit Report

                  </Button>

                </div>

              </motion.div>

            </div>

          )}

        </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default NavigationPage;