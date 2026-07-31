import React from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import VolunteerHero from "../../components/volunteer/VolunteerHero";
import VolunteerStats from "../../components/volunteer/VolunteerStats";
import EmergencyMissionsPreview from "../../components/volunteer/EmergencyMissionsPreview";
import TodaysProgress from "../../components/volunteer/TodaysProgress";

import "./VolunteerDashboard.css";

function VolunteerDashboard({
  volunteer = {
    name: "Arjun Kumar",
    todaySummary: "Ready to make a difference today?",
  },
  stats,
  emergencyMissions,
  progressData = {
    completed: 12,
    total: 16,
    percentage: 75,
  },
  onAcceptMission,
  onViewRoute,
}) {
  return (
    <DashboardLayout role="volunteer" roleTag="Volunteer Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="volunteer-dashboard">

          {/* ========================================= */}
          {/* Hero Section */}
          {/* ========================================= */}

          <section className="volunteer-dashboard-section">

            <VolunteerHero
              volunteer={volunteer}
              onAcceptMission={onAcceptMission}
              onViewRoute={onViewRoute}
            />

          </section>

          {/* ========================================= */}
          {/* Statistics */}
          {/* ========================================= */}

          <section className="volunteer-dashboard-section">

            <div className="volunteer-dashboard-header">

              <h2 className="volunteer-dashboard-heading">

                Rescue Performance &amp; Points

              </h2>

            </div>

            <VolunteerStats stats={stats} />

          </section>

          {/* ========================================= */}
          {/* Missions & Progress */}
          {/* ========================================= */}

          <section className="volunteer-dashboard-section">

            <div className="volunteer-dashboard-header">

              <h2 className="volunteer-dashboard-heading">

                Priority Missions &amp; Daily Goal

              </h2>

            </div>

            <div className="volunteer-dashboard-grid">

              <EmergencyMissionsPreview
                missions={emergencyMissions}
              />

              <TodaysProgress
                completed={progressData.completed}
                total={progressData.total}
                percentage={progressData.percentage}
              />

            </div>

          </section>

        </div>

      </DashboardContainer>
    </DashboardLayout>
  );
}

export default VolunteerDashboard;