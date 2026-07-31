import React from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import AdminHero from "../../components/admin/AdminHero";
import AdminStats from "../../components/admin/AdminStats";
import PlatformActivityPreview from "../../components/admin/PlatformActivityPreview";
import AdminDonationOverview from "../../components/admin/AdminDonationOverview";
import AdminAIInsights from "../../components/admin/AdminAIInsights";
import SystemHealthPreview from "../../components/admin/SystemHealthPreview";

import "./AdminDashboard.css";

function AdminDashboard({
  admin = {
    name: "System Administrator",
    summary:
      "Platform Status: 99.9% Operational • 8 Pending Approval Requests",
  },
  stats,
  activities,
  cityMetrics,
  insight,
  healthMetrics,
  onReviewRequests,
  onViewAnalytics,
  onActionClick,
}) {
  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="admin-dashboard">

          {/* SECTION 1 */}

          <section className="admin-dashboard-section">

            <AdminHero
              admin={admin}
              onReviewRequests={onReviewRequests}
              onViewAnalytics={onViewAnalytics}
            />

          </section>

          {/* SECTION 2 */}

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-header">

              <h2 className="admin-dashboard-section-title">

                System Oversight &amp; Key Metrics

              </h2>

            </div>

            <AdminStats stats={stats} />

          </section>

          {/* SECTION 3 */}

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-header">

              <h2 className="admin-dashboard-section-title">

                Live Activity &amp; Regional Donations

              </h2>

            </div>

            <div className="admin-dashboard-grid">

              <PlatformActivityPreview
                activities={activities}
              />

              <AdminDonationOverview
                cityMetrics={cityMetrics}
              />

            </div>

          </section>

          {/* SECTION 4 */}

          <section className="admin-dashboard-section">

            <div className="admin-dashboard-section-header">

              <h2 className="admin-dashboard-section-title">

                AI Forecasting &amp; System Infrastructure

              </h2>

            </div>

            <div className="admin-dashboard-grid">

              <AdminAIInsights
                insight={insight}
                onActionClick={onActionClick}
              />

              <SystemHealthPreview
                metrics={healthMetrics}
              />

            </div>

          </section>

        </div>

      </DashboardContainer>
    </DashboardLayout>
  );
}

export default AdminDashboard;