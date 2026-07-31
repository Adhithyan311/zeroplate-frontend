import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import DashboardCard from "../../components/dashboard/DashboardCard";
import StatsGrid from "../../components/dashboard/StatsGrid";
import RecentDonations from "../../components/dashboard/RecentDonations";
import RewardProgress from "../../components/dashboard/RewardProgress";
import ZeroAI from "../../components/dashboard/ZeroAI";
import RescueModeView from "../../components/dashboard/RescueModeView";

function DonorDashboard({
  user = { name: "Adhithyan", role: "Donor", points: 650 },
  stats,
  donations,
  reward,
  suggestion,
}) {
  const [rescueMode, setRescueMode] = useState(false);

  return (
    <DashboardLayout
      role="donor"
      roleTag="Donor"
      rescueMode={rescueMode}
      onToggleRescueMode={setRescueMode}
    >
      <DashboardContainer maxWidth="max-w-7xl">
        {rescueMode ? (
          /* Rescue Mode Active View UI */
          <RescueModeView onDisableRescueMode={() => setRescueMode(false)} />
        ) : (
          /* Clean Premium SaaS Layout: Hero -> Metrics -> Activity -> Insights */
          <div className="space-y-8 py-2">
            {/* SECTION 1: Overview & Primary Hero Focal Point */}
            <section className="space-y-3">
              <DashboardCard
                user={user}
                rescueMode={rescueMode}
                onToggleRescueMode={setRescueMode}
              />
            </section>

            {/* SECTION 2: Key Metrics Grouping */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h1>&nbsp;</h1>
              </div>
              <StatsGrid stats={stats} />
            </section>

            {/* SECTION 3: Recent Activity & Rewards Grouping */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h1>&nbsp;</h1>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <RecentDonations donations={donations} />
                <RewardProgress reward={reward} />
              </div>
            </section>

            {/* SECTION 4: AI Insights & Next Steps */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h1>&nbsp;</h1> 
              </div>
              <ZeroAI suggestion={suggestion} />
            </section>
          </div>
        )}
      </DashboardContainer>
    </DashboardLayout>
  );
}

export default DonorDashboard;