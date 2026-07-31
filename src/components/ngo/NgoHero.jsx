import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../common/Button";

function NgoHero({
  ngo = {
    name: "Kerala Food Bank",
    manager: "Sneha",
    summary: "Coordinate resources where they're needed most. Manage incoming food surplus and optimize distribution.",
  },
  onReviewDonations,
  onManageInventory,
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
            NGO Operations Center
          </span>

          {/* 2. NGO Name */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight flex items-center gap-2">
            <span>{ngo.name || "Kerala Food Bank"}</span>
            <span>👋</span>
          </h1>

          {/* 3. Hero Message: Operational & Coordination Tone */}
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium leading-relaxed">
            {ngo.summary || "Coordinate resources where they're needed most. Manage incoming food surplus, track live inventory, and optimize daily distribution to local shelters."}
          </p>

          {/* 4. Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/incoming-donations" onClick={onReviewDonations}>
              <Button
                variant="primary"
                size="md"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 px-5 rounded-xl transition shadow-sm"
              >
                Review Donations
              </Button>
            </Link>

            <Link to="/food-inventory" onClick={onManageInventory}>
              <Button
                variant="outline"
                size="md"
                className="bg-white hover:bg-slate-50 text-slate-700 border-slate-200 font-bold h-11 px-5 rounded-xl transition"
              >
                Manage Inventory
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
            {/* Background Shelter Building */}
            <rect x="30" y="70" width="260" height="110" rx="10" fill="#E6F4EA" stroke="#A7F3D0" strokeWidth="2" />
            <path d="M 20 75 L 160 20 L 300 75 Z" fill="#10B981" />
            <rect x="135" y="110" width="50" height="70" rx="4" fill="#047857" />

            {/* Mint Backdrop Circle */}
            <circle cx="160" cy="100" r="65" fill="#A7F3D0" fillOpacity="0.35" />

            {/* Boxes of Fresh Food Stacked */}
            <rect x="50" y="130" width="40" height="30" rx="4" fill="#D97706" />
            <rect x="55" y="135" width="30" height="20" rx="2" fill="#FEF3C7" />
            <circle cx="70" cy="145" r="4" fill="#EF4444" />

            <rect x="230" y="130" width="40" height="30" rx="4" fill="#D97706" />
            <rect x="235" y="135" width="30" height="20" rx="2" fill="#FEF3C7" />
            <circle cx="250" cy="145" r="4" fill="#10B981" />

            {/* NGO Worker Figure holding Meal Box */}
            <circle cx="160" cy="65" r="15" fill="#FCD34D" />
            <path d="M 145 80 C 145 74, 175 74, 175 80 L 180 130 L 140 130 Z" fill="#047857" />
            <rect x="145" y="100" width="30" height="22" rx="3" fill="#D97706" />
            <text x="160" y="114" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              NGO
            </text>
          </svg>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default NgoHero;
