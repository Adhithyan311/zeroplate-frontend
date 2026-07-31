import React from "react";
import { Link } from "react-router-dom";
import { ShieldAlert, Gift, Heart, Leaf, Utensils, Award, Building2, Users } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";
import { Toggle } from "../common/Input";

function RightSidebarPanel({
  rescueMode = false,
  onToggleRescueMode,
  impactMonth = {
    donations: 24,
    foodKg: 356.5,
    peopleHelped: 512,
    ngosSupported: 8,
  },
  points = 650,
  quote = "The greatest gift you can give is food and hope.",
}) {
  return (
    <div className="space-y-5">
      {/* 1. Rescue Mode Card */}
      <Card padding="md" className="border-amber-200/80 bg-amber-50/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Rescue Mode</h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                Switch to help in emergency food rescue missions.
              </p>
            </div>
          </div>
          <Toggle
            enabled={rescueMode}
            onChange={(val) => onToggleRescueMode && onToggleRescueMode(val)}
          />
        </div>
      </Card>

      {/* 2. Your Impact This Month Card */}
      <Card padding="md" className="relative overflow-hidden">
        <CardHeader>
          <CardTitle className="text-base">Your Impact This Month</CardTitle>
        </CardHeader>
        <CardContent className="pt-2 space-y-3">
          <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
            <span className="text-slate-500 flex items-center gap-1.5 font-medium">
              <Utensils className="w-3.5 h-3.5 text-emerald-600" />
              <span>Total Donations</span>
            </span>
            <span className="font-extrabold text-slate-900">{impactMonth.donations}</span>
          </div>

          <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
            <span className="text-slate-500 flex items-center gap-1.5 font-medium">
              <Leaf className="w-3.5 h-3.5 text-teal-600" />
              <span>Total Food (kg)</span>
            </span>
            <span className="font-extrabold text-slate-900">{impactMonth.foodKg}</span>
          </div>

          <div className="flex items-center justify-between text-xs py-1 border-b border-slate-100">
            <span className="text-slate-500 flex items-center gap-1.5 font-medium">
              <Heart className="w-3.5 h-3.5 text-amber-600" />
              <span>People Helped</span>
            </span>
            <span className="font-extrabold text-slate-900">{impactMonth.peopleHelped}</span>
          </div>

          <div className="flex items-center justify-between text-xs py-1">
            <span className="text-slate-500 flex items-center gap-1.5 font-medium">
              <Building2 className="w-3.5 h-3.5 text-sky-600" />
              <span>NGOs Supported</span>
            </span>
            <span className="font-extrabold text-slate-900">{impactMonth.ngosSupported}</span>
          </div>

          {/* Plant Graphic Illustration */}
          <div className="pt-2 flex justify-end">
            <span className="text-3xl opacity-80">🌿</span>
          </div>
        </CardContent>
      </Card>

      {/* 3. Rewards & Points Card */}
      <Link to="/rewards" className="block">
        <Card padding="md" hover className="bg-gradient-to-r from-orange-50/80 to-amber-50/50 border-amber-200/60">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                Rewards & Points
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl font-black text-slate-900">{points}</span>
                <span className="text-xs font-semibold text-slate-500">Total Points</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
              🎁
            </div>
          </div>
        </Card>
      </Link>

      {/* 4. Quote Motivation Box */}
      <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 text-center space-y-1.5">
        <p className="text-xs font-semibold text-slate-700 italic">
          "{quote}"
        </p>
        <span className="text-[11px] font-bold text-emerald-700 block">
          Keep making a difference! 🌱
        </span>
      </div>
    </div>
  );
}

export default RightSidebarPanel;
