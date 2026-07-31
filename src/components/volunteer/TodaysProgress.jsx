import React from "react";
import { motion } from "framer-motion";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

function TodaysProgress({
  completed = 12,
  total = 16,
  percentage = 75,
}) {
  const radius = 38;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-4 border-b border-slate-100 mb-4">
        <CardTitle className="text-lg font-extrabold text-slate-900">
          Today's Progress
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-center space-y-6">
        <div className="flex items-center justify-around gap-4">
          {/* Radial Circular Progress Arc Ring */}
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Track */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-slate-100"
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Progress Stroke */}
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-emerald-600"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-xl font-extrabold text-slate-900 leading-none">
                {percentage}%
              </span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight mt-0.5">
                Daily Goal
              </span>
            </div>
          </div>

          {/* Missions Ratio Info */}
          <div className="space-y-1 text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {completed} <span className="text-lg font-bold text-slate-400">/ {total}</span>
            </h3>
            <p className="text-xs font-bold text-slate-600">
              Missions Completed
            </p>
          </div>
        </div>

        {/* Horizontal Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5 border border-slate-200/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-emerald-600 h-full rounded-full"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TodaysProgress;
