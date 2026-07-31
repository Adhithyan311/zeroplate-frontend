import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Bot,
  ArrowRight,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import Button from "../../components/common/Button";

import mascotSvg from "../../assets/images/zero-mascot.svg";

import "./AiInsightsPage.css";

const defaultAiCards = [
  {
    id: "AI-101",
    title: "Donation Surplus Prediction",
    tag: "Predictive Analytics",
    content:
      "Surplus spike predicted in Central District tomorrow between 6 PM - 9 PM due to 3 scheduled banquets. Recommend pre-notifying 4 nearby shelters.",
    action: "Notify Shelters",
    priority: "High Impact",
    color: "ai-card-emerald",
  },
  {
    id: "AI-102",
    title: "Risk & Expiry Alert",
    tag: "Risk Prevention",
    content:
      "3 high-volume buffet donations (180 meals total) expiring within 45 mins at Marine Drive. Instant dispatch recommended.",
    action: "Dispatch Rescuers",
    priority: "Urgent Action",
    color: "ai-card-rose",
  },
  {
    id: "AI-103",
    title: "Volunteer Dispatch Optimization",
    tag: "Route Efficiency",
    content:
      "Re-assigning 3 rescuers from Kakkanad to Kaloor Market will cut average pickup response time by 40% (saving ~18 mins per trip).",
    action: "Apply Route Optimization",
    priority: "Optimization",
    color: "ai-card-sky",
  },
  {
    id: "AI-104",
    title: "Beneficiary Demand Forecast",
    tag: "Demand Forecasting",
    content:
      "Shelter food demand forecast shows a 15% surge in Kadavanthra area this weekend. Recommend allocating 300 additional meal packs.",
    action: "Allocate Capacity",
    priority: "Medium Impact",
    color: "ai-card-amber",
  },
];

function AiInsightsPage({
  aiCardsData = defaultAiCards,
}) {
  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="ai-insights-page">

          {/* Header */}

          <div className="ai-insights-header">

            <div>

              <h1 className="ai-insights-title">

                <Sparkles className="ai-insights-title-icon" />

                <span>

                  AI Insights &amp; Predictive Forecasting

                </span>

              </h1>

              <p className="ai-insights-description">

                AI-driven surplus predictions, demand forecasting,
                and risk prevention alerts.

              </p>

            </div>

            <div className="ai-insights-status">

              <span className="ai-insights-status-badge">

                <Bot className="ai-insights-status-icon" />

                ZeroPlate AI Engine Active

              </span>

            </div>

          </div>

          {/* Banner */}

          <div className="ai-insights-banner">

            <div className="ai-insights-banner-content">

              <div className="ai-insights-banner-text">

                <span className="ai-insights-banner-label">

                  AI Model Output v2.4

                </span>

                <h3 className="ai-insights-banner-title">

                  Automated Surplus &amp; Rescue Engine

                </h3>

                <p className="ai-insights-banner-description">

                  Real-time machine learning algorithms analyzing
                  historical donation velocity, traffic patterns,
                  and shelter demand.

                </p>

              </div>

              <img
                src={mascotSvg}
                alt="AI Mascot"
                className="ai-insights-banner-image"
              />

            </div>

          </div>

          {/* AI Cards */}

          <div className="ai-insights-grid">
                        {aiCardsData.map((card) => (

              <motion.div
                key={card.id}
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                whileHover={{
                  y: -2,
                }}
                className={`
                  ai-insights-card
                  ${card.color}
                `}
              >

                <div className="ai-insights-card-content">

                  <div className="ai-insights-card-header">

                    <span className="ai-insights-card-tag">

                      {card.tag}

                    </span>

                    <span className="ai-insights-card-priority">

                      {card.priority}

                    </span>

                  </div>

                  <h3 className="ai-insights-card-title">

                    {card.title}

                  </h3>

                  <p className="ai-insights-card-description">

                    "{card.content}"

                  </p>

                </div>

                <div className="ai-insights-card-footer">

                  <Button
                    variant="primary"
                    size="sm"
                    icon={ArrowRight}
                    iconPosition="right"
                    className="ai-insights-action-button"
                  >

                    {card.action}

                  </Button>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>
  );
}

export default AiInsightsPage;