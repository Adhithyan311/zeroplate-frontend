import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, ShieldCheck, UserPlus, AlertCircle } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultActivities = [
  {
    id: "ACT-101",
    title: "New NGO Verification Request",
    subtitle: "Hope Welfare Trust • 800 Meals/Day capacity",
    time: "10 mins ago",
    type: "Verification",
    status: "Pending Review",
    statusLevel: "pending",
  },
  {
    id: "ACT-102",
    title: "High Surplus Emergency Alert Triggered",
    subtitle: "Grand Palace Hotel (180 Cooked Meals)",
    time: "25 mins ago",
    type: "Emergency",
    status: "Active Mission",
    statusLevel: "active",
  },
  {
    id: "ACT-103",
    title: "New Corporate Donor Registration",
    subtitle: "Infopark Campus Kitchen",
    time: "1 hour ago",
    type: "Registration",
    status: "Verified",
    statusLevel: "verified",
  },
];

function PlatformActivityPreview({ activities = defaultActivities }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-4 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900">
          Platform Activity
        </CardTitle>

        <Link
          to="/audit-logs"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 space-y-3.5 pt-1">
        {activities.map((act) => (
          <motion.div
            key={act.id}
            whileHover={{ x: 2 }}
            className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-slate-100/60 transition-colors"
          >
            <div>
              <h4 className="text-xs font-extrabold text-slate-900 leading-tight">
                {act.title}
              </h4>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                {act.subtitle} • <span className="text-slate-400">{act.time}</span>
              </p>
            </div>

            <span
              className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${
                act.statusLevel === "pending"
                  ? "bg-amber-100 text-amber-800 border-amber-200"
                  : act.statusLevel === "active"
                  ? "bg-rose-100 text-rose-800 border-rose-200"
                  : "bg-emerald-100 text-emerald-800 border-emerald-200"
              }`}
            >
              {act.status}
            </span>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}

export default PlatformActivityPreview;
