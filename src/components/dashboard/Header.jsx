import React from "react";
import { Search, Bell, Menu, ChevronDown } from "lucide-react";
import "./Header.css";

function Header({
  user = {
    name: "Adhithyan",
    role: "Donor",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  },
  notificationCount = 3,
  onSearch,
  onToggleSidebar,
  onNotificationClick,
  onProfileClick,
  rightActions,
  title,
  subtitle,
  className = "",
}) {
  const roleDisplay = user.role
    ? user.role.toUpperCase()
    : "DONOR";

  return (
    <header className={`zp-header ${className}`}>

      {/* Left Section */}

      <div className="zp-header-left">

        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="zp-header-menu-btn"
            aria-label="Open Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div
          className="zp-header-search-wrapper"
          onClick={() => onSearch && onSearch()}
        >
          <Search className="zp-header-search-icon" />

          <input
            type="text"
            readOnly
            placeholder="Search donations, NGOs, volunteers... (Ctrl + K)"
            className="zp-header-search-input"
          />
        </div>

        {title && (
          <div className="zp-header-mobile-title">

            <h1>{title}</h1>

            {subtitle && <p>{subtitle}</p>}

          </div>
        )}

      </div>

      {/* Right Section */}

      <div className="zp-header-actions">

        {rightActions}

        <button
          onClick={onNotificationClick}
          className="zp-header-icon-btn"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />

          {notificationCount > 0 && (
            <span className="zp-header-badge-dot">
              {notificationCount > 9
                ? "9+"
                : notificationCount}
            </span>
          )}
        </button>

        <button
          onClick={onProfileClick}
          className="zp-header-user-profile"
        >
          <img
            src={
              user.avatar ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
            }
            alt={user.name}
            className="zp-header-avatar"
          />

          <div className="zp-header-user-info">

            <h4>
              {user.name || "User"}
            </h4>

            <span className="zp-header-role">
              {roleDisplay}
            </span>

          </div>

          <ChevronDown className="zp-header-chevron" />

        </button>

      </div>

    </header>
  );
}

export default Header;