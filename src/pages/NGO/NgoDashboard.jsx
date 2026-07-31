import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import NgoHero from "../../components/ngo/NgoHero";
import NgoStats from "../../components/ngo/NgoStats";
import IncomingDonationsPreview from "../../components/ngo/IncomingDonationsPreview";
import InventoryOverview from "../../components/ngo/InventoryOverview";
import DistributionProgress from "../../components/ngo/DistributionProgress";
import NgoAI from "../../components/ngo/NgoAI";

import "./NgoDashboard.css";

function NgoDashboard({
  ngo = {
    name: "Kerala Food Bank",
    manager: "Sneha",
    summary:
      "Pending pickups: 5 • Distribution target: 250 families today",
  },

  stats,

  donations,

  inventory,

  distributionData = {
    served: 180,
    target: 250,
    percentage: 72,
  },

  suggestion,

  onReviewDonations,

  onManageInventory,

  onActionClick,
}) {

  return (

    <DashboardLayout
      role="ngo"
      roleTag="NGO Portal"
    >

      <DashboardContainer
        maxWidth="max-w-7xl"
      >

        <div className="ngo-dashboard">

          {/* ================================================= */}
          {/* Hero */}
          {/* ================================================= */}

          <section className="dashboard-section hero-section">

            <NgoHero
              ngo={ngo}
              onReviewDonations={onReviewDonations}
              onManageInventory={onManageInventory}
            />

          </section>

          {/* ================================================= */}
          {/* Statistics */}
          {/* ================================================= */}

          <section className="dashboard-section">

            <div className="section-header">

              <h2 className="section-title">

                NGO Operations & Rescue Metrics

              </h2>

            </div>

            <NgoStats
              stats={stats}
            />

          </section>

          {/* ================================================= */}
          {/* Donations + Inventory */}
          {/* ================================================= */}

          <section className="dashboard-section">

            <div className="section-header">

              <h2 className="section-title">

                Incoming Surplus & Inventory Breakdown

              </h2>

            </div>

            <div className="dashboard-grid">
                            <IncomingDonationsPreview
                donations={donations}
              />

              <InventoryOverview
                categories={inventory}
              />

            </div>

          </section>

          {/* ================================================= */}
          {/* Distribution + AI */}
          {/* ================================================= */}

          <section className="dashboard-section">

            <div className="section-header">

              <h2 className="section-title">

                Distribution Goals & AI Intelligence

              </h2>

            </div>

            <div className="dashboard-grid">

              <DistributionProgress
                served={distributionData.served}
                target={distributionData.target}
                percentage={distributionData.percentage}
              />

              <NgoAI
                suggestion={suggestion}
                onActionClick={onActionClick}
              />

            </div>

          </section>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default NgoDashboard;