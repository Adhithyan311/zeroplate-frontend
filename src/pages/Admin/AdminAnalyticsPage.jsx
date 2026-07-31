import React, { useState } from "react";
import {
  BarChart3,
  Download,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import Card, {
  CardHeader,
  CardTitle,
} from "../../components/common/Card";

import Button from "../../components/common/Button";

import "./AdminAnalyticsPage.css";

function AdminAnalyticsPage() {
  const [timeframe, setTimeframe] = useState("This Month");

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="admin-analytics-page">

          {/* ================= Header ================= */}

          <div className="admin-analytics-header">

            <div>

              <h1 className="admin-analytics-title">

                <BarChart3 className="admin-analytics-title-icon" />

                <span>

                  Platform System Analytics

                </span>

              </h1>

              <p className="admin-analytics-description">

                Comprehensive data on users, NGO registrations,
                volunteer activity, and food rescue trends.

              </p>

            </div>

            <div className="admin-analytics-actions">

              <div className="admin-analytics-timeframe">

                {["This Week", "This Month", "This Year"].map((tf) => (

                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`
                      admin-analytics-time-button
                      ${
                        timeframe === tf
                          ? "admin-analytics-time-button-active"
                          : ""
                      }
                    `}
                  >

                    {tf}

                  </button>

                ))}

              </div>

              <Button
                variant="outline"
                size="sm"
                icon={Download}
                className="admin-analytics-export-button"
              >

                Export Analytics

              </Button>

            </div>

          </div>

          {/* ================= Summary Cards ================= */}

          <div className="admin-analytics-summary-grid">

            <Card
              padding="md"
              className="admin-analytics-summary-card"
            >

              <span className="admin-analytics-summary-label">

                Total Food Rescued

              </span>

              <h3 className="admin-analytics-summary-value">

                18,450 kg

              </h3>

              <p className="admin-analytics-summary-growth admin-analytics-growth-green">

                ▲ 22% growth this month

              </p>

            </Card>

            <Card
              padding="md"
              className="admin-analytics-summary-card"
            >

              <span className="admin-analytics-summary-label">

                Active Platform Users

              </span>

              <h3 className="admin-analytics-summary-value admin-analytics-text-emerald">

                1,280

              </h3>

              <p className="admin-analytics-summary-growth admin-analytics-growth-green">

                ▲ 45 new this week

              </p>

            </Card>

            <Card
              padding="md"
              className="admin-analytics-summary-card"
            >

              <span className="admin-analytics-summary-label">

                Verified NGO Partners

              </span>

              <h3 className="admin-analytics-summary-value admin-analytics-text-amber">

                42 NGOs

              </h3>

              <p className="admin-analytics-summary-growth admin-analytics-growth-amber">

                100% active network

              </p>

            </Card>

            <Card
              padding="md"
              className="admin-analytics-summary-card"
            >

              <span className="admin-analytics-summary-label">

                CO₂ Offset Total

              </span>

              <h3 className="admin-analytics-summary-value admin-analytics-text-teal">

                42.5 Tons

              </h3>

              <p className="admin-analytics-summary-growth admin-analytics-growth-teal">

                🌱 Environmental impact

              </p>

            </Card>

          </div>

          {/* ================= Charts ================= */}

          <div className="admin-analytics-grid">

            <div className="admin-analytics-chart-column">

              <Card className="admin-analytics-chart-card">

                <CardHeader className="admin-analytics-card-header">

                  <CardTitle className="admin-analytics-card-title">

                    Platform Donation Growth (kg)

                  </CardTitle>

                </CardHeader>

                <div className="admin-analytics-chart-area">

                  <div className="admin-analytics-chart-top">

                    <span>

                      20,000 kg

                    </span>

                    <span>

                      Target: 25,000 kg

                    </span>

                  </div>

                  <div className="admin-analytics-bar-chart">
                                        {[
                      { month: "Jan", val: 50, kg: "9,200 kg" },
                      { month: "Feb", val: 62, kg: "11,500 kg" },
                      { month: "Mar", val: 75, kg: "14,100 kg" },
                      { month: "Apr", val: 82, kg: "15,800 kg" },
                      { month: "May", val: 88, kg: "16,900 kg" },
                      { month: "Jun", val: 95, kg: "18,450 kg" },
                    ].map((bar, idx) => (
                      <div
                        key={idx}
                        className="admin-analytics-bar-item"
                      >

                        <div
                          style={{ height: `${bar.val}%` }}
                          className="admin-analytics-bar"
                        >

                          <span className="admin-analytics-bar-tooltip">

                            {bar.kg}

                          </span>

                        </div>

                        <span className="admin-analytics-bar-label">

                          {bar.month}

                        </span>

                      </div>
                    ))}

                  </div>

                </div>

              </Card>

            </div>

            {/* ================= User Distribution ================= */}

            <div className="admin-analytics-distribution-column">

              <Card className="admin-analytics-chart-card">

                <CardHeader className="admin-analytics-card-header">

                  <CardTitle className="admin-analytics-card-title">

                    Platform User Role Distribution

                  </CardTitle>

                </CardHeader>

                <div className="admin-analytics-distribution-list">

                  {[
                    {
                      role: "Food Donors",
                      percentage: 55,
                      count: "704 Donors",
                      color: "admin-analytics-progress-emerald",
                    },
                    {
                      role: "Volunteer Rescuers",
                      percentage: 32,
                      count: "410 Rescuers",
                      color: "admin-analytics-progress-teal",
                    },
                    {
                      role: "NGO Partners",
                      percentage: 10,
                      count: "128 NGOs",
                      color: "admin-analytics-progress-amber",
                    },
                    {
                      role: "Administrators",
                      percentage: 3,
                      count: "38 Admins",
                      color: "admin-analytics-progress-sky",
                    },
                  ].map((item, idx) => (

                    <div
                      key={idx}
                      className="admin-analytics-distribution-item"
                    >

                      <div className="admin-analytics-distribution-header">

                        <span>

                          {item.role} ({item.percentage}%)

                        </span>

                        <span className="admin-analytics-distribution-count">

                          {item.count}

                        </span>

                      </div>

                      <div className="admin-analytics-progress-track">

                        <div
                          className={`admin-analytics-progress-fill ${item.color}`}
                          style={{
                            width: `${item.percentage}%`,
                          }}
                        />

                      </div>

                    </div>

                  ))}

                </div>

              </Card>

            </div>

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>
  );
}

export default AdminAnalyticsPage;