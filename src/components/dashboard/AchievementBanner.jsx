import React from "react";
import { motion } from "framer-motion";
import { Trophy, Star, Sparkles, Award } from "lucide-react";

const defaultAchievement = {
  title: "Milestone Reached: 100 Meals!",
  badgeName: "Food Hero Level 4",
  pointsEarned: 200,
  progress: 80,
  nextBadge: "Planet Saver 🌍",
};

function AchievementBanner({ achievement = defaultAchievement }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-500 via-emerald-600 to-teal-700 p-6 sm:p-8 text-white shadow-lg mb-8"
    >
      {/* Decorative Blur Orbs */}
      <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white">
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Achievement Unlocked</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {achievement.title}
          </h3>

          <p className="text-sm text-emerald-100 leading-relaxed font-medium">
            You rescued over 50 meals this month and earned{" "}
            <span className="font-bold text-white">+{achievement.pointsEarned} XP</span>!
          </p>

          <div className="pt-2 flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs font-bold bg-white/15 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
              <span>{achievement.badgeName}</span>
            </div>
            <span className="text-xs text-emerald-200 font-medium">
              Next: {achievement.nextBadge}
            </span>
          </div>
        </div>

        <motion.div
          animate={{ rotate: [-4, 4, -4], y: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-4xl sm:text-5xl shrink-0 shadow-inner"
        >
          🏆
        </motion.div>
      </div>
    </motion.div>
  );
}

export default AchievementBanner;