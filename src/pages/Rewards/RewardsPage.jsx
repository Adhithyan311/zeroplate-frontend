import React, { useState } from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/common/Card";

import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";

import "./RewardsPage.css";

const defaultAvailableRewards = [
  {
    id: 1,
    title: "Eco Tote Bag",
    points: 300,
    icon: "🛍️",
    unlocked: true,
  },
  {
    id: 2,
    title: "Exclusive T-Shirt",
    points: 500,
    icon: "👕",
    unlocked: true,
  },
  {
    id: 3,
    title: "ZeroPlate Mug",
    points: 1000,
    icon: "☕",
    unlocked: false,
  },
  {
    id: 4,
    title: "Donation Kit",
    points: 1500,
    icon: "📦",
    unlocked: false,
  },
];

const defaultLeaderboard = [
  {
    rank: 1,
    name: "Rahul R.",
    points: 1420,
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
  },
  {
    rank: 2,
    name: "Adhithyan (You)",
    points: 650,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    isUser: true,
  },
  {
    rank: 3,
    name: "Sneha R.",
    points: 580,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
];

function RewardsPage({

  points = 650,

  level = "Level 4 - Food Hero",

  rank = "Top 8%",

  rewards = defaultAvailableRewards,

  leaderboard = defaultLeaderboard,

}) {

  const [activeTab, setActiveTab] = useState("available");

  const [redeemed, setRedeemed] = useState([]);

  const handleRedeem = (id) => {

    setRedeemed([...redeemed, id]);

  };

  return (

    <DashboardLayout
      role="donor"
      roleTag="Donor"
    >

      <DashboardContainer>

        <div className="rewards-page">

          {/* ========================================== */}
          {/* Header */}
          {/* ========================================== */}

          <section className="page-header">

            <div className="page-header-content">

              <h1 className="page-title">

                Rewards & Points

              </h1>

              <p className="page-description">

                Earn kindness points for meal rescues and
                unlock exclusive eco-friendly rewards.

              </p>

            </div>

          </section>

          {/* ========================================== */}
          {/* Summary Cards */}
          {/* ========================================== */}

          <section className="metrics-grid">

            <Card
              padding="lg"
              className="metric-card metric-card-amber"
            >

              <div className="metric-content">

                <div>

                  <span className="metric-label">

                    Kindness Points

                  </span>

                  <h2 className="metric-value">

                    {points}

                  </h2>

                  <span className="metric-caption">

                    Total Points Earned

                  </span>

                </div>

                <div className="metric-icon">

                  🎁

                </div>

              </div>

            </Card>

            <Card
              padding="lg"
              className="metric-card metric-card-emerald"
            >

              <div className="metric-content">

                <div>

                  <span className="metric-label">

                    Current Level

                  </span>

                  <h2 className="metric-level">

                    {level}

                  </h2>

                  <span className="metric-caption">

                    650 / 1000 XP

                  </span>

                </div>

                <div className="metric-icon">

                  ⭐

                </div>

              </div>

            </Card>

            <Card
              padding="lg"
              className="metric-card metric-card-blue"
            >

              <div className="metric-content">

                <div>

                  <span className="metric-label">

                    Rank

                  </span>

                  <h2 className="metric-value">

                    {rank}

                  </h2>

                  <span className="metric-caption">

                    Among all active donors

                  </span>

                </div>

                <div className="metric-icon">

                  🏆

                </div>

              </div>

            </Card>

          </section>

          {/* ========================================== */}
          {/* Rewards */}
          {/* ========================================== */}

          <Card
            padding="md"
            className="rewards-card"
          >

            <div className="reward-tabs">

              {[
                "available",
                "my-rewards",
                "reward-history",
              ].map((tab) => (

                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`reward-tab ${
                    activeTab === tab
                      ? "reward-tab-active"
                      : ""
                  }`}
                >

                  {tab.replace("-", " ")}

                </button>

              ))}

            </div>

            <div className="reward-grid">

              {rewards.map((rewardItem) => {

                const isRedeemed =
                  redeemed.includes(rewardItem.id);

                const canRedeem =
                  points >= rewardItem.points &&
                  !isRedeemed;

                return (

                  <motion.div
                    key={rewardItem.id}
                    whileHover={{ y: -3 }}
                    className="reward-item-card"
                  >
                                        <div className="reward-item-content">

                      <div className="reward-icon">

                        {rewardItem.icon}

                      </div>

                      <h3 className="reward-title">

                        {rewardItem.title}

                      </h3>

                      <Badge
                        variant="emerald"
                        size="sm"
                        className="reward-points"
                      >

                        {rewardItem.points} Points

                      </Badge>

                    </div>

                    <Button
                      variant={
                        isRedeemed
                          ? "secondary"
                          : canRedeem
                          ? "primary"
                          : "outline"
                      }
                      size="sm"
                      fullWidth
                      disabled={
                        !canRedeem && !isRedeemed
                      }
                      onClick={() =>
                        handleRedeem(rewardItem.id)
                      }
                      className="redeem-button"
                    >

                      {isRedeemed
                        ? "Redeemed ✓"
                        : canRedeem
                        ? "Redeem Now"
                        : `Locked (${rewardItem.points} Pts)`}

                    </Button>

                  </motion.div>

                );

              })}

            </div>

          </Card>

          {/* ========================================== */}
          {/* Leaderboard */}
          {/* ========================================== */}

          <Card
            padding="md"
            className="leaderboard-card"
          >

            <CardHeader
              action={

                <span className="leaderboard-caption">

                  Monthly Top Donors

                </span>

              }
            >

              <CardTitle className="leaderboard-title">

                <Trophy className="leaderboard-icon" />

                <span>

                  Leaderboard (This Month)

                </span>

              </CardTitle>

            </CardHeader>

            <CardContent className="leaderboard-content">

              {leaderboard.map((item) => (

                <div
                  key={item.rank}
                  className={`leaderboard-item ${
                    item.isUser
                      ? "leaderboard-item-user"
                      : ""
                  }`}
                >

                  <div className="leaderboard-left">

                    <span
                      className={`leaderboard-rank ${
                        item.rank === 1
                          ? "rank-gold"
                          : item.rank === 2
                          ? "rank-silver"
                          : "rank-bronze"
                      }`}
                    >

                      #{item.rank}

                    </span>

                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="leaderboard-avatar"
                    />

                    <span className="leaderboard-name">

                      {item.name}

                    </span>

                  </div>

                  <span className="leaderboard-points">

                    {item.points} Pts

                  </span>

                </div>

              ))}

            </CardContent>

          </Card>

        </div>
              </DashboardContainer>

    </DashboardLayout>

  );

}

export default RewardsPage;