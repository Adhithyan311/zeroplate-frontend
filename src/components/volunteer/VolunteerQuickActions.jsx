import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ClipboardList, Navigation, ShieldAlert, MessageSquare, Award, ArrowUpRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const quickActionsData = [
  {
    id: "accept",
    title: "Accept Mission",
    icon: ClipboardList,
    path: "/available-missions",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    id: "route",
    title: "Navigation",
    icon: Navigation,
    path: "/navigation",
    color: "bg-sky-50 text-sky-700 border-sky-200 group-hover:bg-sky-600 group-hover:text-white",
  },
  {
    id: "emergency",
    title: "Emergency Alerts",
    icon: ShieldAlert,
    path: "/emergency-alerts",
    color: "bg-rose-50 text-rose-700 border-rose-200 group-hover:bg-rose-600 group-hover:text-white",
  },
  {
    id: "messages",
    title: "Messages",
    icon: MessageSquare,
    path: "/messages",
    color: "bg-purple-50 text-purple-700 border-purple-200 group-hover:bg-purple-600 group-hover:text-white",
  },
  {
    id: "leaderboard",
    title: "Leaderboard",
    icon: Award,
    path: "/leaderboard",
    color: "bg-amber-50 text-amber-700 border-amber-200 group-hover:bg-amber-600 group-hover:text-white",
  },
];

function VolunteerQuickActions({ items = quickActionsData }) {
  return (
    <Card className="bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5 mb-6">
      <CardHeader className="p-0 pb-3 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900">
          Quick Actions
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {items.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link key={action.id || idx} to={action.path}>
                <motion.div
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative p-3.5 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/70 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`p-2 rounded-xl border transition-colors duration-200 ${action.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                      {action.title}
                    </h4>
                  </div>

                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0 transition-colors" />
                </motion.div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export default VolunteerQuickActions;
