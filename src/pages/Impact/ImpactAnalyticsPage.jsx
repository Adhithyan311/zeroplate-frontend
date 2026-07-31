import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Leaf,
  Utensils,
  Heart,
  Wind,
  BarChart2,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/common/Card";
import Badge from "../../components/common/Badge";

import "./ImpactAnalyticsPage.css";

const defaultCategoryData = [
  {
    category: "Veg Meals",
    count: "58 Meals",
    weight: "145 kg",
    percentage: "45%",
  },
  {
    category: "Non-Veg Meals",
    count: "32 Meals",
    weight: "96 kg",
    percentage: "25%",
  },
  {
    category: "Fruits & Produce",
    count: "24 Packs",
    weight: "62.5 kg",
    percentage: "18%",
  },
  {
    category: "Bakery & Packaged",
    count: "14 Items",
    weight: "53 kg",
    percentage: "12%",
  },
];

function ImpactAnalyticsPage({
  summary = {
    totalDonations: 128,
    foodSavedKg: 356.5,
    co2ReducedKg: 245.3,
    livesImpacted: 512,
  },
}) {
  return (
    <DashboardLayout role="donor" roleTag="Donor">
      <DashboardContainer>

        <div className="impact-analytics-page">

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <div className="impact-header">

            <div className="impact-header-badge">

              <TrendingUp className="impact-header-badge-icon" />

              <span>

                Community Impact Analytics

              </span>

            </div>

            <h1 className="impact-title">

              Impact Analytics

            </h1>

            <p className="impact-description">

              Real-time breakdown of your food rescue contributions and
              environmental metrics.

            </p>

          </div>

          {/* ================================= */}
          {/* Statistics */}
          {/* ================================= */}

          <div className="impact-stats-grid">

            <Card padding="md">

              <div className="impact-stat-card">

                <div className="impact-stat-icon impact-stat-icon-meals">

                  <Utensils className="impact-stat-svg" />

                </div>

                <div>

                  <span className="impact-stat-label">

                    Total Meals Shared

                  </span>

                  <span className="impact-stat-value">

                    {summary.totalDonations}

                  </span>

                </div>

              </div>

            </Card>

            <Card padding="md">

              <div className="impact-stat-card">

                <div className="impact-stat-icon impact-stat-icon-food">

                  <Leaf className="impact-stat-svg" />

                </div>

                <div>

                  <span className="impact-stat-label">

                    Food Saved

                  </span>

                  <span className="impact-stat-value">

                    {summary.foodSavedKg} kg

                  </span>

                </div>

              </div>

            </Card>

            <Card padding="md">

              <div className="impact-stat-card">

                <div className="impact-stat-icon impact-stat-icon-co2">

                  <Wind className="impact-stat-svg" />

                </div>

                <div>

                  <span className="impact-stat-label">

                    CO₂ Emissions Saved

                  </span>

                  <span className="impact-stat-value">

                    {summary.co2ReducedKg} kg

                  </span>

                </div>

              </div>

            </Card>

            <Card padding="md">

              <div className="impact-stat-card">

                <div className="impact-stat-icon impact-stat-icon-people">

                  <Heart className="impact-stat-svg" />

                </div>

                <div>

                  <span className="impact-stat-label">

                    People Helped

                  </span>

                  <span className="impact-stat-value">

                    {summary.livesImpacted}

                  </span>

                </div>

              </div>

            </Card>

          </div>

          {/* ================================= */}
          {/* Charts Section */}
          {/* ================================= */}

          <div className="impact-content-grid">

            <div className="impact-chart-column">

              <Card padding="md">

                <CardHeader
                  action={
                    <Badge variant="emerald">

                      Weekly Activity

                    </Badge>
                  }
                >

                  <CardTitle className="impact-chart-title">

                    <BarChart2 className="impact-chart-icon" />

                    <span>

                      Donation Activity & Savings Growth

                    </span>

                  </CardTitle>

                </CardHeader>

                <CardContent className="impact-chart-content">

                  <div className="impact-bars">
                                        {[
                      { day: "Mon", meals: 18, pct: "65%" },
                      { day: "Tue", meals: 24, pct: "85%" },
                      { day: "Wed", meals: 12, pct: "45%" },
                      { day: "Thu", meals: 30, pct: "95%" },
                      { day: "Fri", meals: 22, pct: "75%" },
                      { day: "Sat", meals: 15, pct: "55%" },
                      { day: "Sun", meals: 28, pct: "90%" },
                    ].map((d) => (

                      <div
                        key={d.day}
                        className="impact-bar-row"
                      >

                        <span className="impact-bar-day">

                          {d.day}

                        </span>

                        <div className="impact-bar-track">

                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: d.pct }}
                            transition={{ duration: 0.8 }}
                            className="impact-bar-fill"
                          />

                        </div>

                        <span className="impact-bar-value">

                          {d.meals} Meals

                        </span>

                      </div>

                    ))}

                  </div>

                </CardContent>

              </Card>

            </div>

            {/* ================================= */}
            {/* Category Distribution */}
            {/* ================================= */}

            <div className="impact-category-column">

              <Card padding="md">

                <CardHeader>

                  <CardTitle className="impact-category-title">

                    Donation Categories

                  </CardTitle>

                </CardHeader>

                <CardContent className="impact-category-content">

                  {defaultCategoryData.map((cat, idx) => (

                    <div
                      key={idx}
                      className="impact-category-item"
                    >

                      <div className="impact-category-header">

                        <span className="impact-category-name">

                          {cat.category}

                        </span>

                        <span className="impact-category-percent">

                          {cat.percentage}

                        </span>

                      </div>

                      <div className="impact-category-details">

                        <span>

                          {cat.count}

                        </span>

                        <span>

                          {cat.weight}

                        </span>

                      </div>

                    </div>

                  ))}

                </CardContent>

              </Card>

            </div>

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default ImpactAnalyticsPage;