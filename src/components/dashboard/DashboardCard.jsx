import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, ShieldAlert, ShieldCheck } from "lucide-react";
import heroImage from "../../assets/images/dashboard-hero.png";
import Button from "../common/Button";
import "./DashboardCard.css";

function DashboardCard({
  user = { name: "Adhithyan" },
  onToggleRescueMode,
  rescueMode = false,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="zp-hero-card"
    >
      <div className="zp-hero-bg"></div>

      <div className="zp-hero-layout">

        {/* LEFT */}

        <div className="zp-hero-content">

          <span className="zp-hero-label">
            Community Giving Portal
          </span>

          <h1 className="zp-hero-heading">
            {user.name || "Adhithyan"} 👋
          </h1>

          <p className="zp-hero-text">
            Every donation creates hope. Track your local food rescue impact,
            earn kindness badges, and nourish families in need across your city.
          </p>

          <div className="zp-hero-actions">

            <Link to="/donate">
              <Button
                variant="primary"
                size="md"
                icon={Plus}
                className="zp-primary-btn"
              >
                Donate Surplus Food
              </Button>
            </Link>

            {onToggleRescueMode && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onToggleRescueMode(!rescueMode)}
                className={`zp-rescue-toggle-btn ${
                  rescueMode
                    ? "zp-rescue-toggle-active"
                    : "zp-rescue-toggle-idle"
                }`}
              >
                <div className="zp-rescue-left">
                  {rescueMode ? (
                    <ShieldCheck className="w-4 h-4" />
                  ) : (
                    <ShieldAlert className="w-4 h-4" />
                  )}

                  <span>
                    {rescueMode
                      ? "Rescue Mode Active"
                      : "Rescue Mode"}
                  </span>
                </div>

                <span
                  className={`zp-rescue-status-pill ${
                    rescueMode
                      ? "zp-rescue-pill-on"
                      : "zp-rescue-pill-off"
                  }`}
                >
                  {rescueMode ? "ON" : "OFF"}
                </span>
              </motion.button>
            )}

          </div>

        </div>

        {/* RIGHT */}

        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="zp-hero-image-wrapper"
        >
          <img
            src={heroImage}
            alt="Donate Food Illustration"
            className="zp-hero-img"
          />
        </motion.div>

      </div>
    </motion.section>
  );
}

export default DashboardCard;