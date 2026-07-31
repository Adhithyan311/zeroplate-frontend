import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, AlertTriangle, Package } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultCategories = [
  { name: "Cooked Meals", amount: "180 kg", percentage: 75, color: "bg-emerald-600" },
  { name: "Fresh Produce", amount: "140 kg", percentage: 60, color: "bg-teal-600" },
  { name: "Bakery & Bread", amount: "80 kg", percentage: 40, color: "bg-amber-500" },
  { name: "Packaged Kits", amount: "50 kg", percentage: 25, color: "bg-sky-500" },
];

function InventoryOverview({ categories = defaultCategories, totalWeight = "450 kg" }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-3 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Package className="w-5 h-5 text-emerald-600" />
          <span>Inventory Overview</span>
        </CardTitle>

        <Link
          to="/food-inventory"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View Inventory</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-between pt-1 space-y-3.5">
        {/* Warning Alert Banner */}
        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>150 kg cooked meals expiring within 2 hours! Distribute soon.</span>
        </div>

        {/* Categories Bar Gauges */}
        <div className="space-y-3">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>{cat.name}</span>
                <span className="text-slate-900 font-extrabold">{cat.amount}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.percentage}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${cat.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default InventoryOverview;
