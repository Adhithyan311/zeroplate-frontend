import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Building2, CheckCircle2 } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultCenters = [
  { name: "Community Center Kadavanthra", target: "120 Meals", status: "Delivered", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "Anand Haven Orphanage", target: "80 Meals", status: "En Route", color: "text-amber-700 bg-amber-50 border-amber-200" },
  { name: "City Shelter North End", target: "50 Meals", status: "Scheduled", color: "text-slate-600 bg-slate-100 border-slate-200" },
];

function DistributionProgress({
  served = 180,
  target = 250,
  percentage = 72,
  centers = defaultCenters,
}) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-3 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900">
          Distribution Progress
        </CardTitle>

        <Link
          to="/distribution"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-between pt-1 space-y-4">
        {/* Main Ratio & Progress Gauge */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">
              {served} <span className="text-sm font-bold text-slate-400">/ {target} Families</span>
            </span>
            <span className="text-sm font-extrabold text-emerald-600">{percentage}%</span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-emerald-600 h-full rounded-full"
            />
          </div>
        </div>

        {/* Active Distribution Centers */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            Today's Rescue Outlets
          </h4>

          {centers.map((c, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-800">{c.name}</span>
              </div>

              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${c.color}`}>
                {c.status} ({c.target})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default DistributionProgress;
