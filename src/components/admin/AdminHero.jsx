import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../common/Button";

function AdminHero({
  admin = {
    name: "System Administrator",
    summary: "Monitor and strengthen the ZeroPlate ecosystem. Oversee platform health, inspect NGO verifications, and track predictive insights.",
  },
  onReviewRequests,
  onViewAnalytics,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F4FAF6] via-[#FFFFFF] to-[#F8FAFC] border border-emerald-100/80 p-6 lg:p-8 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
        {/* Left Content Column */}
        <div className="flex-1 text-left space-y-3.5 z-10 w-full">
          {/* 1. Role Brand Badge */}
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block">
            System Governance Center
          </span>

          {/* 2. Admin Name */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight flex items-center gap-2">
            <span>{admin.name || "Platform Admin"}</span>
            <span>👋</span>
          </h1>

          {/* 3. Hero Message: Governance & Analytical Tone */}
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium leading-relaxed">
            {admin.summary || "Monitor and strengthen the ZeroPlate ecosystem. Oversee platform health, inspect NGO verifications, and track predictive insights."}
          </p>

          {/* 4. Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/reports" onClick={onReviewRequests}>
              <Button
                variant="primary"
                size="md"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 px-5 rounded-xl transition shadow-sm"
              >
                Review Requests
              </Button>
            </Link>

            <Link to="/analytics" onClick={onViewAnalytics}>
              <Button
                variant="outline"
                size="md"
                className="bg-white hover:bg-slate-50 text-slate-700 border-slate-200 font-bold h-11 px-5 rounded-xl transition"
              >
                View System Analytics
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Artwork Column (~25-30% width) */}
        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="relative shrink-0 w-full max-w-[240px] sm:max-w-[270px] lg:max-w-[280px] flex justify-center items-center"
        >
          <svg
            width="280"
            height="180"
            viewBox="0 0 320 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-xs"
          >
            {/* Background Control Panel Screen */}
            <rect x="30" y="40" width="260" height="140" rx="12" fill="#0F172A" stroke="#1E293B" strokeWidth="3" />
            <rect x="40" y="55" width="240" height="25" rx="6" fill="#1E293B" />
            <circle cx="55" cy="67.5" r="4" fill="#EF4444" />
            <circle cx="67" cy="67.5" r="4" fill="#F59E0B" />
            <circle cx="79" cy="67.5" r="4" fill="#10B981" />

            {/* Mint Backdrop Circle */}
            <circle cx="160" cy="115" r="55" fill="#10B981" fillOpacity="0.15" />

            {/* Shield Center Icon */}
            <path
              d="M 160 85 L 190 100 V 130 C 190 150, 160 165, 160 165 C 160 165, 130 150, 130 130 V 100 L 160 85 Z"
              fill="#10B981"
            />
            <path
              d="M 152 125 L 158 131 L 170 118"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Dashboard Graphs Visual */}
            <path d="M 50 150 L 70 120 L 90 135 L 110 105" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <path d="M 210 150 L 230 110 L 250 125 L 270 95" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default AdminHero;
