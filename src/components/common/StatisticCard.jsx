import React from "react";
import { motion } from "framer-motion";
import Card from "./Card";

/**
 * StatisticCard - Standardized SaaS KPI Card
 * Premium compact dashboard card for metrics.
 */

function StatisticCard({
  title,
  value,
  trend,
  icon: Icon,
  color = "bg-slate-50 text-slate-600 border-slate-200/80",
}) {
  return (
    <motion.div
      whileHover={{
        y: -3,
        scale: 1.01,
      }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
      className="h-full"
    >
      <Card
        className="
          group
          h-full
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-5
          lg:p-6
          shadow-sm
          hover:shadow-md
          transition-all
          duration-200
          flex
          flex-col
          justify-between
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 mb-4">

          <span
            className="
              truncate
              text-[11px]
              font-extrabold
              uppercase
              tracking-wider
              text-slate-400
            "
          >
            {title}
          </span>

          {Icon && (
            <div
              className={`
                w-10
                h-10
                rounded-xl
                border
                ${color}
                flex
                items-center
                justify-center
                shrink-0
                shadow-sm
                transition-all
                duration-200
                group-hover:scale-105
              `}
            >
              <Icon className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Value */}
        <div>

          <h3
            className="
              text-2xl
              sm:text-3xl
              lg:text-4xl
              font-black
              tracking-tight
              leading-tight
              text-slate-900
            "
          >
            {value}
          </h3>

          {trend && (
            <div
              className="
                inline-flex
                items-center
                gap-1.5
                mt-3
                rounded-lg
                border
                border-emerald-200
                bg-emerald-50
                px-2.5
                py-1
                text-[11px]
                font-bold
                text-emerald-700
              "
            >
              <span>{trend}</span>
            </div>
          )}

        </div>
      </Card>
    </motion.div>
  );
}

export default StatisticCard;