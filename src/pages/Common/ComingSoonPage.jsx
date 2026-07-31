import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Rocket, Home } from "lucide-react";
import Button from "../../components/common/Button";
import mascotSvg from "../../assets/images/zero-mascot.svg";

function ComingSoonPage({ featureTitle = "Advanced Feature" }) {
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
          <div className="absolute -top-1 -right-1 p-2 rounded-full bg-emerald-600 text-white shadow-md">
            <Rocket className="w-4 h-4" />
          </div>
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 tracking-wide flex items-center justify-center gap-1 max-w-[160px] mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            Under Construction
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-3">
            {featureTitle} Coming Soon!
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed">
            We are currently building this feature to enhance your ZeroPlate AI food rescue experience. Stay tuned for the upcoming release!
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-center">
          <Link to="/">
            <Button variant="primary" size="md" icon={Home} className="bg-emerald-600 hover:bg-emerald-700 font-bold text-xs shadow-md shadow-emerald-600/20">
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default ComingSoonPage;
