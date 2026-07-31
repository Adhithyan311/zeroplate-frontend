import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ServerCrash, RefreshCw, Home } from "lucide-react";
import Button from "../../components/common/Button";

function ServerErrorPage() {
  const handleReload = () => {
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
        <div className="w-20 h-20 rounded-full bg-amber-50 border-4 border-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-xs">
          <ServerCrash className="w-10 h-10 stroke-[2.2]" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 tracking-wide">
            Error 500 • Internal Server Error
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            Temporary Server Issue
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
            Our system backend encountered an unexpected response. The ZeroPlate engineering team has been notified.
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-3">
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={handleReload} className="font-bold text-xs">
            Reload Page
          </Button>

          <Link to="/">
            <Button variant="primary" size="sm" icon={Home} className="bg-emerald-600 font-bold text-xs">
              Return Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default ServerErrorPage;
