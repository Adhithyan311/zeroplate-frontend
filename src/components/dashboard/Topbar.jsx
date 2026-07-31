import { FaBell, FaSearch } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Topbar.css";

function Topbar() {
  return (
    <motion.header
      className="dashboard-topbar"
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {/* Left */}

      <div className="topbar-left">

        <div className="topbar-greeting">

          <span className="topbar-badge">
            ✨ Welcome Back
          </span>

          <h2 className="topbar-title">
            Good Morning, Vidya! ☀️
          </h2>

          <p className="topbar-subtitle">
            You're making a real difference today. Keep inspiring your
            community through every donation.
          </p>

        </div>

      </div>

      {/* Center */}

      <div className="topbar-search">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search donations, NGOs, volunteers..."
        />

      </div>

      {/* Right */}

      <div className="topbar-right">

        <button
          className="notification"
          aria-label="Notifications"
        >
          <FaBell />

          <span>3</span>

        </button>

        <button
          className="profile-box"
          aria-label="User Profile"
        >
          <img
            src="https://i.pravatar.cc/150?img=32"
            alt="Profile"
          />

          <div className="profile-info">

            <h4>Vidya</h4>

            <p>Donor</p>

          </div>

        </button>

      </div>

    </motion.header>
  );
}

export default Topbar;