import DashboardLayout from "../../layouts/DashboardLayout";

import RewardHero from "../../components/rewards/RewardHero";
import XPProgress from "../../components/rewards/XPProgress";
import BadgeCard from "../../components/rewards/BadgeCard";
import RewardCard from "../../components/rewards/RewardCard";

import { badges, rewards } from "../../data/rewardsData";

import "./Rewards.css";

function Rewards() {

  return (

    <DashboardLayout>

      <div className="rewards-page">

        {/* ========================================== */}
        {/* Hero */}
        {/* ========================================== */}

        <section className="hero-section">

          <RewardHero />

        </section>

        {/* ========================================== */}
        {/* XP Progress */}
        {/* ========================================== */}

        <section className="xp-section">

          <XPProgress />

        </section>

        {/* ========================================== */}
        {/* Achievement Badges */}
        {/* ========================================== */}

        <section className="rewards-section">

          <div className="section-header">

            <div className="section-header-content">

              <span className="section-tag badges-tag">

                Achievement Collection

              </span>

              <h2 className="section-title">

                🏆 Your Badges

              </h2>

              <p className="section-description">

                Milestones you've unlocked by helping reduce
                food waste.

              </p>

            </div>

          </div>

          <div className="badges-grid">

            {badges.map((badge, index) => (

              <BadgeCard
                key={index}
                emoji={badge.emoji}
                title={badge.title}
                description={badge.description}
              />

            ))}

          </div>

        </section>

        <div className="section-divider" />

        {/* ========================================== */}
        {/* Rewards */}
        {/* ========================================== */}

        <section className="rewards-section">

          <div className="section-header">

            <div className="section-header-content">

              <span className="section-tag marketplace-tag">

                Kindness Marketplace

              </span>

              <h2 className="section-title">

                🎁 Redeem Rewards

              </h2>

              <p className="section-description">

                Exchange your earned Kindness Points for
                exclusive rewards and recognition.

              </p>

            </div>

          </div>

          <div className="rewards-grid">
                        {rewards.map((reward, index) => (

              <RewardCard
                key={index}
                emoji={reward.emoji}
                title={reward.title}
                points={reward.points}
              />

            ))}

          </div>

        </section>

      </div>
          </DashboardLayout>

  );

}

export default Rewards;