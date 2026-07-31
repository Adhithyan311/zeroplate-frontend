import React from "react";
import { motion } from "framer-motion";
import { Utensils, Package, Users, Activity, TrendingUp } from "lucide-react";
import Card from "../common/Card";

const defaultStats = [
  {
    id: 1,
    title: "Incoming Donations",
    value: "14",
    trend: "▲ 3 pending pickup",
    icon: Utensils,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  },
  {
    id: 2,
    title: "Food Available",
    value: "450 kg",
    trend: "Fresh meals & produce",
    icon: Package,
    color: "bg-teal-50 text-teal-700 border-teal-200/80",
  },
  {
    id: 3,
    title: "Families Served",
    value: "320",
    trend: "▲ 45 today",
    icon: Users,
    color: "bg-amber-50 text-amber-700 border-amber-200/80",
  },
  {
    id: 4,
    title: "Volunteers Active",
    value: "12",
    trend: "On duty right now",
    icon: Activity,
    color: "bg-sky-50 text-sky-700 border-sky-200/80",
  },
];

function NgoStats({ stats = defaultStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((item, index) => {
        const Icon = item.icon || Utensils;

        return (
          <motion.div
            key={item.id || index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className="h-full"
          >
            <Card className="h-full bg-white border border-slate-200/80 shadow-xs hover:shadow-sm rounded-2xl p-5 flex flex-col justify-between transition-all duration-200">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 truncate">
                  {item.title}
                </span>

                <div className={`w-10 h-10 rounded-xl border ${item.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {item.value}
                </h3>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50/90 border border-emerald-200/60 px-2.5 py-0.5 rounded-lg mt-3">
                  <span>{item.trend}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

export default NgoStats;