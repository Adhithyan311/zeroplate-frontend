import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, ChevronRight, Crown } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";

const defaultTopVolunteers = [
  { rank: 1, name: "Sneha R.", points: "1,250 pts", avatar: "🥇", badge: "Master Rescuer" },
  { rank: 2, name: "Arjun Kumar (You)", points: "2,350 pts", avatar: "🥈", badge: "Rank #12", isUser: true },
  { rank: 3, name: "Ramesh P.", points: "1,120 pts", avatar: "🥉", badge: "Impact Hero" },
];

function VolunteerLeaderboardPreview({ volunteers = defaultTopVolunteers }) {
  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-xs rounded-3xl overflow-hidden p-5">
      <CardHeader className="p-0 pb-4 flex items-center justify-between border-b border-slate-100 mb-2">
        <CardTitle className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <span>Leaderboard</span>
        </CardTitle>

        <Link
          to="/leaderboard"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </CardHeader>

      <CardContent className="p-0 flex-1 space-y-3 pt-1">
        {volunteers.map((vol) => (
          <motion.div
            key={vol.rank}
            whileHover={{ x: 2 }}
            className={`flex items-center justify-between p-3 rounded-2xl border transition-colors ${
              vol.isUser
                ? "bg-emerald-50/80 border-emerald-200 font-bold"
                : "bg-slate-50/70 border-slate-100 hover:bg-slate-100/60"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-extrabold w-6 text-center">{vol.avatar}</span>
              <div>
                <h4 className="text-xs font-extrabold text-slate-900 leading-tight">
                  {vol.name}
                </h4>
                <span className="text-[10px] text-slate-500 font-medium">{vol.badge}</span>
              </div>
            </div>

            <span className="text-xs font-extrabold text-slate-900 shrink-0">
              {vol.points}
            </span>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}

export default VolunteerLeaderboardPreview;
