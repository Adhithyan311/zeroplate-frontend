import React from "react";
import { motion } from "framer-motion";
import { Bike, Utensils, Heart, Star, TrendingUp } from "lucide-react";
import "../dashboard/StatsGrid.css";

const defaultVolunteerStats = [
  {
    id: "active-missions",
    label: "Active Missions",
    value: "8",
    trend: "+2 from yesterday",
    icon: Bike,
    bg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  },
  {
    id: "meals-rescued",
    label: "Meals Rescued",
    value: "156",
    trend: "+28 today",
    icon: Utensils,
    bg: "bg-teal-50 text-teal-600 border border-teal-100",
  },
  {
    id: "families-helped",
    label: "Families Helped",
    value: "92",
    trend: "+14 today",
    icon: Heart,
    bg: "bg-amber-50 text-amber-600 border border-amber-100",
  },
  {
    id: "volunteer-rating",
    label: "Volunteer Rating",
    value: "4.8 ★",
    trend: "Top 12% this week",
    icon: Star,
    bg: "bg-sky-50 text-sky-600 border border-sky-100",
  },
];

function VolunteerStats({ stats = defaultVolunteerStats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((item, index) => {
        const Icon = item.icon || Bike;
        return (
          <motion.div
            key={item.id || index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.05 }}
            whileHover={{ y: -2 }}
            className="zp-stat-card"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="zp-stat-label">{item.label}</span>
              <div className={`zp-stat-icon-box ${item.bg}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h3 className="zp-stat-value">{item.value}</h3>
              <div className="zp-stat-trend">
                <TrendingUp className="w-3 h-3 text-emerald-600" />
                <span>{item.trend}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default VolunteerStats;
