import React from "react";
import { motion } from "framer-motion";
import { Wrench, Clock, ShieldCheck } from "lucide-react";
import mascotSvg from "../../assets/images/zero-mascot.svg";

function MaintenancePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5"
      >
        <div className="relative inline-block">
          <img src={mascotSvg} alt="AI Mascot" className="w-20 h-20 mx-auto object-contain drop-shadow-md" />
          <div className="absolute -bottom-1 -right-1 p-2 rounded-full bg-emerald-600 text-white shadow-md">
            <Wrench className="w-4 h-4" />
          </div>
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 tracking-wide">
            Scheduled System Upgrade
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            ZeroPlate AI Maintenance
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
            We are performing scheduled core AI engine updates to optimize food dispatch speeds. Operations will resume shortly.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <span>Expected Completion: 15 Minutes</span>
        </div>
      </motion.div>
    </div>
  );
}

export default MaintenancePage;
