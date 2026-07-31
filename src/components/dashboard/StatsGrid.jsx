import React from "react";
import { motion } from "framer-motion";
import {
  Utensils,
  Leaf,
  Heart,
  Wind,
  TrendingUp,
} from "lucide-react";
import "./StatsGrid.css";

const donorStatsData = [
  {
    id: "meals",
    label: "Meals Donated",
    value: "128",
    trend: "+12 this week",
    icon: Utensils,
    bg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
  },
  {
    id: "food-saved",
    label: "Food Saved",
    value: "356.5 kg",
    trend: "+15.8 kg this week",
    icon: Leaf,
    bg: "bg-teal-50 text-teal-600 border border-teal-100",
  },
  {
    id: "lives",
    label: "Lives Impacted",
    value: "512",
    trend: "+45 this week",
    icon: Heart,
    bg: "bg-amber-50 text-amber-600 border border-amber-100",
  },
  {
    id: "co2",
    label: "CO₂ Reduced",
    value: "245.3 kg",
    trend: "+22.0 kg this week",
    icon: Wind,
    bg: "bg-sky-50 text-sky-600 border border-sky-100",
  },
];

function StatsGrid({ stats = donorStatsData }) {
  return (
    <div className="zp-stats-grid">
      {stats.map((item, index) => {
        const Icon = item.icon || Utensils;

        return (
          <motion.div
            key={item.id || index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: index * 0.06,
            }}
            whileHover={{
              y: -6,
            }}
            className="zp-stat-card"
          >
            {/* Top */}

            <div className="zp-stat-top">

              <div>

                <p className="zp-stat-label">
                  {item.label}
                </p>

                <h2 className="zp-stat-value">
                  {item.value}
                </h2>

              </div>

              <div className={`zp-stat-icon-box ${item.bg}`}>
                <Icon className="w-5 h-5" />
              </div>

            </div>

            {/* Bottom */}

            <div className="zp-stat-bottom">

              <div className="zp-stat-trend">
                <TrendingUp className="w-3.5 h-3.5" />

                <span>{item.trend}</span>
              </div>

            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default StatsGrid;