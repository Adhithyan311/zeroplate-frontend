import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, ChevronRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultSystemMetrics = [
  { name: "FastAPI Backend Server", status: "Operational", ping: "24ms", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "PostgreSQL Database Load", status: "18% Load", ping: "Normal", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "AI Dispatch Engine", status: "Online", ping: "Active", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
];

function SystemHealthPreview({ metrics = defaultSystemMetrics }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-3 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-600" />
          <span>System Health & Infrastructure</span>
        </CardTitle>

        <Link
          to="/system-health"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View Health</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 flex flex-col justify-between pt-1 space-y-3">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>All System Services Healthy (99.9% Uptime)</span>
          </span>
        </div>

        <div className="space-y-2">
          {metrics.map((m, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <span className="font-semibold text-slate-800">{m.name}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${m.color}`}>
                {m.status} ({m.ping})
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default SystemHealthPreview;
