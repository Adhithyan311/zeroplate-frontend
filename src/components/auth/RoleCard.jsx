import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCheck } from "react-icons/fa";

import "./RoleCard.css";

function RoleCard({
  icon,
  title,
  features,
  buttonText,
  to,
  color,
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="role-card"
    >
      {/* ================= Header ================= */}

      <div className="role-card-header">

        <div
          className={`role-card-icon ${
            color === "green"
              ? "green"
              : "blue"
          }`}
        >
          {icon}
        </div>

        <h2 className="role-card-title">
          {title}
        </h2>

      </div>

      {/* ================= Features ================= */}

      <div className="role-card-features">

        <div className="role-card-feature-list">

          {features.map((feature, index) => (

            <div
              key={index}
              className="role-card-feature"
            >

              <FaCheck
                className={`role-card-check ${
                  color === "green"
                    ? "green"
                    : "blue"
                }`}
              />

              <span className="role-card-feature-text">
                {feature}
              </span>

            </div>

          ))}

        </div>

      </div>

      {/* ================= Footer ================= */}

      <div className="role-card-footer">

        <Link
          to={to}
          className={`role-card-button ${
            color === "green"
              ? "green"
              : "blue"
          }`}
        >

          <span>{buttonText}</span>

          <FaArrowRight className="role-card-arrow" />

        </Link>

      </div>

    </motion.div>
  );
}

export default RoleCard;