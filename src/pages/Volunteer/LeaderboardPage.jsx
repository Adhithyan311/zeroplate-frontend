import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  Crown,
  Zap,
  Flame,
  ShieldCheck,
  Lock,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, {
  CardHeader,
  CardTitle,
} from "../../components/common/Card";

import "./LeaderboardPage.css";

const weeklyLeaders = [
  {
    rank: 1,
    name: "Sneha R.",
    points: 3450,
    missions: 28,
    badge: "Master Rescuer 🏆",
    avatar: "🥇",
  },
  {
    rank: 2,
    name: "Vikas T.",
    points: 2980,
    missions: 24,
    badge: "Impact Champion ⚡",
    avatar: "🥈",
  },
  {
    rank: 3,
    name: "Priya S.",
    points: 2740,
    missions: 22,
    badge: "Rapid Dispatch 🚀",
    avatar: "🥉",
  },
  {
    rank: 4,
    name: "Arjun Kumar (You)",
    points: 2350,
    missions: 18,
    badge: "Speed Rescue Star ⚡",
    avatar: "⭐",
    isUser: true,
  },
  {
    rank: 5,
    name: "Karthik N.",
    points: 2120,
    missions: 16,
    badge: "Eco Warrior 🌿",
    avatar: "5",
  },
  {
    rank: 6,
    name: "Rahul G.",
    points: 1950,
    missions: 15,
    badge: "Night Rescuer 🌙",
    avatar: "6",
  },
];

const achievementsList = [
  {
    id: "A-1",
    title: "Master Rescuer",
    desc: "Complete 25+ food rescue missions",
    icon: Trophy,
    unlocked: true,
    color:
      "text-amber-500 bg-amber-50 border-amber-200/70",
  },
  {
    id: "A-2",
    title: "Speed Star",
    desc: "Complete 5 high-priority pickups under 30 mins",
    icon: Zap,
    unlocked: true,
    color:
      "text-emerald-500 bg-emerald-50 border-emerald-200/70",
  },
  {
    id: "A-3",
    title: "Community Hero",
    desc: "Help 100+ families through food donations",
    icon: Crown,
    unlocked: true,
    color:
      "text-sky-500 bg-sky-50 border-sky-200/70",
  },
  {
    id: "A-4",
    title: "Night Guardian",
    desc: "Complete 10 evening surplus pickups (after 8 PM)",
    icon: Flame,
    unlocked: false,
    color:
      "text-slate-400 bg-slate-100 border-slate-200/70",
  },
];

function LeaderboardPage() {
  const [timeframe, setTimeframe] =
    useState("Weekly");

  return (
    <DashboardLayout
      role="volunteer"
      roleTag="Volunteer Portal"
    >
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="leaderboard-page">

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <div className="leaderboard-header">

            <div className="leaderboard-header-content">

              <h1 className="leaderboard-title">

                <Trophy className="leaderboard-title-icon" />

                <span>

                  Volunteer Leaderboard

                </span>

              </h1>

              <p className="leaderboard-description">

                Compete, earn badges, and celebrate
                community food rescue champions.

              </p>

            </div>

            {/* ============================== */}
            {/* Timeframe Selector */}
            {/* ============================== */}

            <div className="leaderboard-timeframe-selector">

              {["Weekly", "Monthly", "All Time"].map(
                (tf) => (

                  <button
                    key={tf}
                    onClick={() =>
                      setTimeframe(tf)
                    }
                    className={`leaderboard-timeframe-button ${
                      timeframe === tf
                        ? "leaderboard-timeframe-active"
                        : ""
                    }`}
                  >

                    {tf}

                  </button>

                )
              )}

            </div>

          </div>

          {/* ================================= */}
          {/* Current User Banner */}
          {/* ================================= */}

          <div className="leaderboard-user-banner">

            <div className="leaderboard-user-banner-content">

              <div className="leaderboard-user-info">

                <div className="leaderboard-rank-medallion">

                  #4

                </div>

                <div>

                  <span className="leaderboard-user-label">

                    Your Current Ranking ({timeframe})

                  </span>

                  <h3 className="leaderboard-user-name">

                    Arjun Kumar

                  </h3>

                  <p className="leaderboard-user-level">

                    Level 4 Rescue Hero • Top 10% This Week

                  </p>

                </div>

              </div>

              <div className="leaderboard-user-stats">

                <div className="leaderboard-stat">

                  <span className="leaderboard-stat-label">

                    Total Points

                  </span>

                  <span className="leaderboard-stat-value leaderboard-points">

                    2,350 pts

                  </span>

                </div>

                <div className="leaderboard-divider" />

                <div className="leaderboard-stat">

                  <span className="leaderboard-stat-label">

                    Missions Done

                  </span>

                  <span className="leaderboard-stat-value">

                    18

                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* ================================= */}
          {/* Main Grid */}
          {/* ================================= */}

          <div className="leaderboard-grid">

            {/* Rankings */}

            <div className="leaderboard-main-section">

              <Card className="leaderboard-card">

                <CardHeader className="leaderboard-card-header">

                  <CardTitle className="leaderboard-card-title">

                    {timeframe} Volunteer Leaderboard

                  </CardTitle>

                </CardHeader>

                <div className="leaderboard-table">

                  {weeklyLeaders.map((vol) => (

                    <div
                      key={vol.rank}
                      className={`leaderboard-row ${
                        vol.isUser
                          ? "leaderboard-row-current-user"
                          : ""
                      }`}
                    >

                      <div className="leaderboard-volunteer-info">

                        <span className="leaderboard-avatar">

                          {vol.avatar}

                        </span>

                        <div>

                          <h4 className="leaderboard-volunteer-name">

                            {vol.name}

                          </h4>

                          <span className="leaderboard-volunteer-badge">

                            {vol.badge}

                          </span>

                        </div>

                      </div>

                      <div className="leaderboard-volunteer-stats">
                                                <div className="leaderboard-stat-block">

                          <span className="leaderboard-stat-heading">

                            Missions

                          </span>

                          <span className="leaderboard-stat-number">

                            {vol.missions}

                          </span>

                        </div>

                        <div className="leaderboard-stat-block">

                          <span className="leaderboard-stat-heading">

                            Points

                          </span>

                          <span className="leaderboard-stat-points">

                            {vol.points} pts

                          </span>

                        </div>

                      </div>

                    </div>

                  ))}

                </div>

              </Card>

            </div>

            {/* ================================= */}
            {/* Achievement Gallery */}
            {/* ================================= */}

            <div className="leaderboard-sidebar">

              <Card className="achievement-card">

                <div className="achievement-card-header">

                  <h3 className="achievement-title">

                    <Award className="achievement-title-icon" />

                    <span>

                      Achievement Badges

                    </span>

                  </h3>

                </div>

                <div className="achievement-list">

                  {achievementsList.map((ach) => {

                    const Icon = ach.icon;

                    return (

                      <motion.div
                        key={ach.id}
                        whileHover={{
                          y: -2,
                        }}
                        className={`achievement-item ${
                          ach.unlocked
                            ? "achievement-unlocked"
                            : "achievement-locked"
                        }`}
                      >

                        <div
                          className={`achievement-icon-wrapper ${ach.color}`}
                        >

                          <Icon className="achievement-icon" />

                        </div>

                        <div className="achievement-content">

                          <div className="achievement-heading">

                            <h5 className="achievement-name">

                              {ach.title}

                            </h5>

                            {ach.unlocked ? (

                              <ShieldCheck className="achievement-status-unlocked" />

                            ) : (

                              <Lock className="achievement-status-locked" />

                            )}

                          </div>

                          <p className="achievement-description">

                            {ach.desc}

                          </p>

                        </div>

                      </motion.div>

                    );

                  })}

                </div>

              </Card>

            </div>

          </div>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );
}

export default LeaderboardPage;