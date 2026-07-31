import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Package, TrendingUp } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultCityMetrics = [
  { city: "Kochi Metro Region", weight: "8,450 kg", percentage: 85, color: "bg-emerald-600" },
  { city: "Trivandrum City", weight: "5,200 kg", percentage: 65, color: "bg-teal-600" },
  { city: "Kozhikode District", weight: "4,800 kg", percentage: 55, color: "bg-sky-500" },
];

function AdminDonationOverview({ cityMetrics = defaultCityMetrics }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-3 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-600" />
          <span>Donation Overview</span>
        </CardTitle>

        <Link
          to="/donations"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-between pt-1 space-y-4">
        <div className="space-y-1">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-slate-900">
              18,450 kg <span className="text-xs font-bold text-slate-400">Total Food Saved</span>
            </span>
            <span className="text-xs font-extrabold text-emerald-600">▲ 98.4% Fulfillment</span>
          </div>
        </div>

        <div className="space-y-3">
          {cityMetrics.map((c, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>{c.city}</span>
                <span className="text-slate-900 font-extrabold">{c.weight}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.percentage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${c.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default AdminDonationOverview;
