import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";
import Button from "../../components/common/Button";

function ForbiddenPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5"
      >
        <div className="w-20 h-20 rounded-full bg-rose-50 border-4 border-rose-100 text-rose-600 flex items-center justify-center mx-auto shadow-xs">
          <ShieldAlert className="w-10 h-10 stroke-[2.2]" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 tracking-wide">
            Error 403 • Access Denied
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            Access Restricted
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
            You do not have administrative permissions to view this page. Please contact your system administrator if you believe this is an error.
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-3">
          <Link to="/">
            <Button variant="outline" size="sm" icon={ArrowLeft} className="font-bold text-xs">
              Go Back
            </Button>
          </Link>

          <Link to="/login">
            <Button variant="primary" size="sm" icon={Home} className="bg-emerald-600 font-bold text-xs">
              Return Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default ForbiddenPage;
