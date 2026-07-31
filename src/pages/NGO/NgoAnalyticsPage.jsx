import React, { useState } from "react";
import { motion } from "framer-motion";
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

import "./NgoAnalyticsPage.css";

function NgoAnalyticsPage() {

  const [timeframe, setTimeframe] =
    useState("This Month");

  const summaryCards = [
    {
      title: "Total Food Rescued",
      value: "4,850 kg",
      change: "▲ 18% from last month",
      color: "slate",
    },
    {
      title: "Total Meals Served",
      value: "12,400",
      change: "▲ 1,250 this week",
      color: "emerald",
    },
    {
      title: "Active Beneficiaries",
      value: "28 Shelters",
      change: "100% On-time fulfillment",
      color: "amber",
    },
    {
      title: "CO₂ Offset",
      value: "11.2 Tons",
      change: "🌱 Carbon reduction",
      color: "teal",
    },
  ];

  const weeklyData = [
    {
      day: "Mon",
      value: 65,
      kg: "420 kg",
    },
    {
      day: "Tue",
      value: 80,
      kg: "550 kg",
    },
    {
      day: "Wed",
      value: 55,
      kg: "380 kg",
    },
    {
      day: "Thu",
      value: 90,
      kg: "680 kg",
    },
    {
      day: "Fri",
      value: 75,
      kg: "510 kg",
    },
    {
      day: "Sat",
      value: 95,
      kg: "720 kg",
    },
    {
      day: "Sun",
      value: 60,
      kg: "400 kg",
    },
  ];

  return (

    <DashboardLayout
      role="ngo"
      roleTag="NGO Portal"
    >

      <DashboardContainer
        maxWidth="max-w-7xl"
      >

        <div className="analytics-page"> </div>

          {/* ================= Header ================= */}

          <div className="analytics-header">

            <div>

              <h1 className="analytics-title">

                <BarChart3 className="analytics-title-icon" />

                NGO Analytics & Operations

              </h1>

              <p className="analytics-subtitle">

                Track food rescue trends,
                distribution volume,
                and beneficiary impact metrics.

              </p>

            </div>

            <div className="analytics-actions">

              <div className="time-selector">

                {[
                  "This Week",
                  "This Month",
                  "This Year",
                ].map((item) => (

                  <button
                    key={item}
                    onClick={() =>
                      setTimeframe(item)
                    }
                    className={
                      timeframe === item
                        ? "time-btn active"
                        : "time-btn"
                    }
                  >
                    {item}
                  </button>

                ))}

              </div>

              <Button
                variant="outline"
                size="sm"
                icon={Download}
                className="export-btn"
              >
                Export PDF
              </Button>

            </div>

          </div>

          {/* ================= Summary Cards ================= */}

          <div className="summary-grid">

            {summaryCards.map((card) => (

              <Card
                key={card.title}
                padding="md"
                className={`summary-card ${card.color}`}
              >

                <span className="summary-label">

                  {card.title}

                </span>

                <h3 className="summary-value">

                  {card.value}

                </h3>

                <p className="summary-change">

                  {card.change}

                </p>

              </Card>

            ))}

          </div>

          {/* Charts Start in Part 1B */}

          <div className="analytics-grid">
                      {/* ================= Weekly Analytics ================= */}

          <div className="analytics-chart-section">

            <Card className="analytics-card">

              <CardHeader className="analytics-card-header">

                <CardTitle className="analytics-card-title">

                  Weekly Food Rescue Volume (kg)

                </CardTitle>

              </CardHeader>

              <div className="chart-wrapper">

                <div className="chart-header">

                  <span>1,200 kg</span>

                  <span>Goal : 1,500 kg</span>

                </div>

                <div className="bar-chart">

                  {weeklyData.map((bar) => (

                    <motion.div
                      key={bar.day}
                      className="bar-column"
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: .4,
                      }}
                    >

                      <div className="bar-tooltip">

                        {bar.kg}

                      </div>

                      <motion.div
                        className="bar-fill"
                        initial={{
                          height: 0,
                        }}
                        animate={{
                          height: `${bar.value}%`,
                        }}
                        transition={{
                          duration: .8,
                        }}
                      />

                      <span className="bar-day">

                        {bar.day}

                      </span>

                    </motion.div>

                  ))}

                </div>

              </div>

            </Card>

          </div>

          {/* ================= Food Category ================= */}

          <div className="category-section">

            <Card className="analytics-card">

              <CardHeader className="analytics-card-header">

                <CardTitle className="analytics-card-title">

                  Food Category Breakdown

                </CardTitle>

              </CardHeader>

              <div className="category-list">

                {[
                  {
                    category: "Cooked Meals",
                    percentage: 40,
                    weight: "1,940 kg",
                    color: "emerald",
                  },
                  {
                    category: "Fresh Produce",
                    percentage: 30,
                    weight: "1,455 kg",
                    color: "teal",
                  },
                  {
                    category: "Bakery & Bread",
                    percentage: 18,
                    weight: "873 kg",
                    color: "amber",
                  },
                  {
                    category: "Packaged Kits",
                    percentage: 12,
                    weight: "582 kg",
                    color: "sky",
                  },
                ].map((item) => (

                  <div
                    key={item.category}
                    className="category-item"
                  >

                    <div className="category-top">

                      <span>

                        {item.category}
                        ({item.percentage}%)

                      </span>

                      <strong>

                        {item.weight}

                      </strong>

                    </div>

                    <div className="progress-track">

                      <motion.div
                        className={`progress-fill ${item.color}`}
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${item.percentage}%`,
                        }}
                        transition={{
                          duration: .9,
                        }}
                      />

                    </div>

                  </div>

                ))}

              </div>

            </Card>

          </div>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default NgoAnalyticsPage;