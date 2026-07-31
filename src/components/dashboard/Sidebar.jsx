import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Utensils,
  History,
  TrendingUp,
  Gift,
  MessageSquare,
  Users,
  User,
  Settings,
  LogOut,
  X,
  PlusCircle,
  Package,
  Navigation as NavIcon,
  BarChart3,
  ShieldAlert,
  ClipboardList,
  CheckCircle2,
  Award,
  Building2,
  FileText,
  Activity,
  Sparkles,
  ShieldCheck,
  ToggleLeft,
  ToggleRight
} from "lucide-react";
import Logo from "../common/Logo";
import Badge from "../common/Badge";
import "./Sidebar.css";

// Default Menu Definitions per Role matching SaaS Reference
export const ROLE_MENU_ITEMS = {
  donor: [
    { title: "Dashboard", icon: LayoutDashboard, path: "/donor" },
    { title: "Create Donation", icon: PlusCircle, path: "/donate" },
    { title: "My Donations", icon: Package, path: "/donations" },
    
    { title: "Donation Tracking", icon: NavIcon, path: "/tracking" },
    { title: "Impact Analytics", icon: BarChart3, path: "/impact" },
    { title: "Rewards & Points", icon: Gift, path: "/rewards" },
    { title: "Messages", icon: MessageSquare, path: "/messages" },
    { title: "Community", icon: Users, path: "/community" },
    { title: "Profile", icon: User, path: "/profile" },
  ],
  volunteer: [
    { title: "Dashboard", icon: LayoutDashboard, path: "/volunteer" },
    { title: "Available Missions", icon: ClipboardList, path: "/available-missions", count: 4 },
    { title: "Accepted Missions", icon: CheckCircle2, path: "/accepted-missions", count: 2 },
    { title: "Mission History", icon: History, path: "/mission-history" },
    { title: "Navigation", icon: NavIcon, path: "/navigation" },
    { title: "Emergency Alerts", icon: ShieldAlert, path: "/emergency-alerts", badge: "Live" },
    { title: "Leaderboard", icon: Award, path: "/leaderboard" },
    { title: "Messages", icon: MessageSquare, path: "/messages" },
    { title: "Community", icon: Users, path: "/community" },
    { title: "Profile", icon: User, path: "/profile" },
  ],
  ngo: [
    { title: "Dashboard", icon: LayoutDashboard, path: "/ngo" },
    { title: "Incoming Donations", icon: Utensils, path: "/incoming-donations", count: 4 },
    { title: "Food Inventory", icon: Package, path: "/food-inventory" },
    { title: "Beneficiaries", icon: Building2, path: "/beneficiaries" },
    { title: "Volunteer Management", icon: Users, path: "/volunteer-management" },
    { title: "Distribution", icon: ClipboardList, path: "/distribution" },
    { title: "Analytics", icon: BarChart3, path: "/ngo-analytics" },
    { title: "Messages", icon: MessageSquare, path: "/messages" },
    { title: "Community", icon: Users, path: "/community" },
    { title: "Profile", icon: User, path: "/profile" },
  ],
  admin: [
    { title: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    { title: "Users", icon: Users, path: "/users" },
    { title: "NGOs", icon: Building2, path: "/ngos" },
    { title: "Volunteers", icon: Users, path: "/volunteers" },
    { title: "Donations", icon: Utensils, path: "/admin/donations" },
    { title: "Analytics", icon: BarChart3, path: "/analytics" },
    { title: "Reports", icon: FileText, path: "/reports" },
    { title: "AI Insights", icon: Sparkles, path: "/ai-insights", badge: "AI" },
    { title: "System Health", icon: Activity, path: "/system-health" },
    { title: "Audit Logs", icon: ShieldCheck, path: "/audit-logs" },
    { title: "Messages", icon: MessageSquare, path: "/messages" },
  ],
};

function Sidebar({
  role = "donor",
  menuItems,
  isOpen = false,
  onClose,
  onLogout,
  roleTag,
  rescueMode = false,
  onToggleRescueMode,
  className = ""
}) {
  const location = useLocation();
  
  React.useEffect(() => {
    if (role) {
      localStorage.setItem("userRole", role.toLowerCase());
    }
  }, [role]);

  const itemsToRender = menuItems || ROLE_MENU_ITEMS[role.toLowerCase()] || ROLE_MENU_ITEMS.donor;

  const isPathActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname === path) return true;
    return false;
  };

  const renderNavItems = () => (
    <nav className="zp-sidebar-nav">
      {itemsToRender.map((item) => {
        const Icon = item.icon;
        const active = isPathActive(item.path);

        return (
          <Link
            key={item.title}
            to={item.path}
            onClick={onClose}
            className={`zp-sidebar-link ${active ? "active" : ""}`}
          >
            <div className="zp-sidebar-link-content">
              {Icon && <Icon className="zp-sidebar-icon" />}
              <span>{item.title}</span>
            </div>

            {item.badge && (
              <span className="zp-sidebar-badge">{item.badge}</span>
            )}

            {item.count !== undefined && (
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                active ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800"
              }`}>
                {item.count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  const renderBottomSection = () => (
    <div className="zp-sidebar-bottom">
      <Link
        to="/settings"
        onClick={onClose}
        className={`zp-sidebar-link ${isPathActive("/settings") ? "active" : ""}`}
      >
        <div className="zp-sidebar-link-content">
          <Settings className="zp-sidebar-icon text-slate-400" />
          <span className="text-slate-600">Settings</span>
        </div>
      </Link>

      <button
        onClick={onLogout || (() => { window.location.href = "/login"; })}
        className="zp-sidebar-logout-btn"
      >
        <LogOut className="w-4 h-4 shrink-0 text-red-500" />
        <span className="text-red-500">Logout</span>
      </button>
    </div>
  );

  return (
    <>
      <aside className={`zp-sidebar hidden lg:flex ${className}`}>
        <div className="zp-sidebar-header">
          <Logo logoOnly={true} roleTag={roleTag || `${role.charAt(0).toUpperCase() + role.slice(1)}`} />
        </div>
        {renderNavItems()}
        {renderBottomSection()}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="zp-sidebar-mobile-overlay lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="zp-sidebar-mobile lg:hidden"
            >
              <div className="zp-sidebar-header">
                <Logo logoOnly={true} roleTag={roleTag || role} />
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  aria-label="Close sidebar"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              {renderNavItems()}
              {renderBottomSection()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;