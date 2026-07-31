import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, Crown, Star, ChevronRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultLeaderboard = {
  userRank: 12,
  userPoints: 2350,
  currentLevel: "Level 4 Rescue Hero",
  weeklyPosition: "Top 10%",
  achievementBadge: "Speed Star ⚡",
  topVolunteers: [
    { rank: 1, name: "Sneha R.", points: 3450, avatar: "🥇", badge: "Master Rescuer" },
    { rank: 2, name: "Vikas T.", points: 2980, avatar: "🥈", badge: "Impact Champion" },
    { rank: 3, name: "Priya S.", points: 2740, avatar: "🥉", badge: "Rapid Dispatch" },
  ],
};

function Leaderboard({ leaderboard = defaultLeaderboard }) {
  const data = { ...defaultLeaderboard, ...leaderboard };

  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>Leaderboard</span>
          </CardTitle>

          <Link
            to="/leaderboard"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <span>Full Board</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 pt-2">
        {/* User Rank Box */}
        <div className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 p-3.5 text-white shadow-sm">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-extrabold text-emerald-100 uppercase tracking-wide">Your Rank</span>
            </div>
            <span className="text-xs font-bold text-amber-300">{data.userPoints} pts</span>
          </div>

          <div className="flex items-baseline justify-between">
            <h4 className="text-2xl font-extrabold text-white">#{data.userRank}</h4>
            <span className="text-xs text-emerald-100 font-semibold">{data.weeklyPosition}</span>
          </div>
        </div>

        {/* Top 3 Performers */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Top Weekly Volunteers
          </span>

          {data.topVolunteers.map((vol) => (
            <div
              key={vol.rank}
              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-sm font-bold">{vol.avatar}</span>
                <div>
                  <h5 className="font-bold text-slate-800">{vol.name}</h5>
                  <span className="text-[10px] text-slate-500">{vol.badge}</span>
                </div>
              </div>

              <span className="font-extrabold text-slate-900">{vol.points} pts</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default Leaderboard;
