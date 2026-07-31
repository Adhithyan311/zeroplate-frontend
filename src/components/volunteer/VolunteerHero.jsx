import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../common/Button";

function VolunteerHero({
  volunteer = {
    name: "Arjun Kumar",
    todaySummary: "Your next rescue mission is waiting. Deliver food quickly and power zero-waste rescue in your city.",
  },
  onAcceptMission,
  onViewRoute,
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
            Rescue Movement Portal
          </span>

          {/* 2. User Name */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight flex items-center gap-2">
            <span>{volunteer.name || "Arjun Kumar"}</span>
            <span>👋</span>
          </h1>

          {/* 3. Hero Message: Action & Movement Tone */}
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl font-medium leading-relaxed">
            {volunteer.todaySummary || "Your next rescue mission is waiting. Deliver surplus food quickly, earn rescue points, and power zero-waste rescue in your city."}
          </p>

          {/* 4. Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="/available-missions" onClick={onAcceptMission}>
              <Button
                variant="primary"
                size="md"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 px-5 rounded-xl transition shadow-sm"
              >
                Accept Mission
              </Button>
            </Link>

            <Link to="/navigation" onClick={onViewRoute}>
              <Button
                variant="outline"
                size="md"
                className="bg-white hover:bg-slate-50 text-slate-700 border-slate-200 font-bold h-11 px-5 rounded-xl transition"
              >
                View Live Route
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
            {/* Background City Skyline Outline */}
            <path
              d="M 20 180 L 20 140 L 40 140 L 40 120 L 60 120 L 60 180 M 240 180 L 240 130 L 265 130 L 265 110 L 290 110 L 290 180"
              stroke="#D1FAE5"
              strokeWidth="2"
              fill="#ECFDF5"
            />

            {/* Mint Circular Backdrop */}
            <circle cx="170" cy="110" r="75" fill="#A7F3D0" fillOpacity="0.4" />
            <circle cx="170" cy="110" r="60" fill="#6EE7B7" fillOpacity="0.3" />

            {/* Heart float icon */}
            <path
              d="M 125 45 C 125 40, 132 40, 135 45 C 138 40, 145 40, 145 45 C 145 52, 135 58, 135 58 C 135 58, 125 52, 125 45 Z"
              fill="#10B981"
            />

            {/* Green Scooter / Moped in background right */}
            <path d="M 210 145 C 210 125, 230 120, 255 120 L 285 120 C 295 120, 305 130, 310 145 Z" fill="#10B981" />
            <circle cx="220" cy="165" r="18" fill="#1F2937" stroke="#E5E7EB" strokeWidth="3" />
            <circle cx="300" cy="165" r="18" fill="#1F2937" stroke="#E5E7EB" strokeWidth="3" />
            <circle cx="220" cy="165" r="7" fill="#9CA3AF" />
            <circle cx="300" cy="165" r="7" fill="#9CA3AF" />
            <path d="M 295 140 L 310 100 L 300 100" stroke="#047857" strokeWidth="5" strokeLinecap="round" />
            <circle cx="310" cy="95" r="5" fill="#FBBF24" />

            {/* Volunteer Male Figure holding Food Box */}
            <circle cx="170" cy="65" r="16" fill="#FCD34D" />
            <path d="M 158 55 C 158 48, 182 48, 182 55 Z" fill="#047857" />
            <path d="M 155 55 L 188 55" stroke="#047857" strokeWidth="3.5" strokeLinecap="round" />

            <path d="M 156 60 C 154 65, 154 70, 156 73" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            <path d="M 184 60 C 186 65, 186 70, 184 73" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />

            <path d="M 150 82 C 150 75, 190 75, 190 82 L 195 135 L 145 135 Z" fill="#10B981" />
            <circle cx="170" cy="95" r="5" fill="#FFFFFF" />

            {/* Cardboard Rescue Food Box */}
            <rect x="135" y="115" width="75" height="45" rx="6" fill="#D97706" stroke="#B45309" strokeWidth="2" />
            <rect x="140" y="122" width="65" height="30" rx="4" fill="#FEF3C7" />
            <text x="172.5" y="134" fill="#92400E" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              RESCUE
            </text>
            <text x="172.5" y="145" fill="#92400E" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
              FOOD
            </text>
            <path d="M 172.5 147 L 172.5 149" stroke="#92400E" strokeWidth="2" />

            {/* Volunteer Arms holding box */}
            <path d="M 150 90 L 135 125 L 150 135" stroke="#10B981" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 190 90 L 210 125 L 195 135" stroke="#10B981" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

            {/* Pants */}
            <path d="M 145 135 L 145 180 L 165 180 L 170 145 L 175 180 L 195 180 L 195 135 Z" fill="#1E3A8A" />
          </svg>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default VolunteerHero;
