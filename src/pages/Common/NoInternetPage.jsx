import React from "react";
import { motion } from "framer-motion";
import { WifiOff, RefreshCw } from "lucide-react";
import Button from "../../components/common/Button";

function NoInternetPage() {
  const handleTryReconnect = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5"
      >
        <div className="w-20 h-20 rounded-full bg-slate-100 border-4 border-slate-200 text-slate-500 flex items-center justify-center mx-auto shadow-xs">
          <WifiOff className="w-10 h-10 stroke-[2]" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 tracking-wide">
            Network Offline
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            Connection Lost
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
            Please check your internet connection or Wi-Fi settings. ZeroPlate AI will automatically sync your rescue data once reconnected.
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center">
          <Button
            variant="primary"
            size="md"
            icon={RefreshCw}
            onClick={handleTryReconnect}
            className="bg-emerald-600 hover:bg-emerald-700 font-bold text-xs shadow-md shadow-emerald-600/20"
          >
            Retry Connection
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default NoInternetPage;
