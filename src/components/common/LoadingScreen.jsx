import React from "react";
import { motion } from "framer-motion";
import Spinner from "./Spinner";
import mascotSvg from "../../assets/images/zero-mascot.svg";

function LoadingScreen({ message = "Loading ZeroPlate AI..." }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-4"
      >
        <div className="relative inline-block">
          <img src={mascotSvg} alt="AI Mascot" className="w-16 h-16 mx-auto object-contain drop-shadow-md animate-bounce" />
        </div>

        <div className="space-y-1">
          <Spinner size="md" className="mx-auto text-emerald-600 mb-2" />
          <p className="text-sm font-extrabold text-slate-900 tracking-tight">{message}</p>
          <p className="text-xs text-slate-400 font-medium">Connecting to AI Rescue Network...</p>
        </div>
      </motion.div>
    </div>
  );
}

export default LoadingScreen;
