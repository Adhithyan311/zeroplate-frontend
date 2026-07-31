import React from "react";
import { Link } from "react-router-dom";
import logoImg from "../../assets/logo.png";
import "./Logo.css";

function Logo({ roleTag, className = "", to = "/", logoOnly = false }) {
  if (logoOnly) {
    return (
      <Link to={to} className={`zp-logo-only-container ${className}`}>
        <img
          src={logoImg}
          alt="ZeroPlate AI"
          className="zp-logo-only-img"
        />
      </Link>
    );
  }

  return (
    <Link to={to} className={`zp-logo-container ${className}`}>
      <img
        src={logoImg}
        alt="ZeroPlate AI"
        className="zp-logo-full-img"
      />
    </Link>
  );
}

export default Logo;