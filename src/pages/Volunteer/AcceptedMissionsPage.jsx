import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Navigation,
  MessageSquare,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  XCircle,
  Info,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./AcceptedMissionsPage.css";

const initialAcceptedMissions = [
  {
    id: "M-101",
    title: "Cooked Meals Pickup (150 Meals)",
    ngoName: "Kerala Food Bank",
    ngoContact: "+91 98765 43210",
    ngoPerson: "Manager Ramesh K.",
    pickupAddress: "MG Road, North End, Kochi, Kerala",
    pickupTime: "09:30 AM",
    dropAddress: "Community Center, Kadavanthra, Kochi",
    dropTime: "10:15 AM",
    status: "Active",
    currentStep: 2,
    stepLabel: "On the way to Pickup",
    weight: "25 kg • 150 Meal Boxes",
    instructions:
      "Gate 2 rear entrance. Contact manager Ramesh on arrival.",
    rewardPoints: 120,
    eta: "15 min",
  },
  {
    id: "M-102",
    title: "Fresh Fruits & Vegetables (40 kg)",
    ngoName: "Hope Foundation",
    ngoContact: "+91 98123 45678",
    ngoPerson: "Coordinator Priya S.",
    pickupAddress: "Kaloor Market Block B, Kochi",
    pickupTime: "11:00 AM",
    dropAddress: "Anand Haven Orphanage, Edappally",
    dropTime: "11:45 AM",
    status: "Active",
    currentStep: 1,
    stepLabel: "Accepted • Preparing Departure",
    weight: "40 kg • Fresh Crates",
    instructions:
      "Bring crates transport box. Handle ripe fruits with care.",
    rewardPoints: 80,
    eta: "40 min",
  },
];

function AcceptedMissionsPage() {
  const [activeTab, setActiveTab] = useState("Active");
  const [acceptedList, setAcceptedList] = useState(
    initialAcceptedMissions
  );
  const [expandedId, setExpandedId] = useState("M-101");
  const [cancelModalId, setCancelModalId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleCancelMission = (id) => {
    setAcceptedList((prev) =>
      prev.filter((mission) => mission.id !== id)
    );
    setCancelModalId(null);
  };

  return (
    <DashboardLayout
      role="volunteer"
      roleTag="Volunteer Portal"
    >
      <DashboardContainer maxWidth="max-w-7xl">
        <div className="accepted-missions-page">

          {/* ====================================== */}
          {/* Page Header */}
          {/* ====================================== */}

          <section className="missions-header">

            <div className="missions-header-content">

              <h1 className="missions-title">
                Accepted Missions
              </h1>

              <p className="missions-description">
                Track and manage your active accepted rescue
                missions.
              </p>

            </div>

            <div className="mission-filter-tabs">

              {["Active", "Completed", "Cancelled"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`mission-filter-tab ${
                      activeTab === tab
                        ? "mission-filter-tab-active"
                        : ""
                    }`}
                  >
                    {tab}{" "}
                    {tab === "Active"
                      ? `(${acceptedList.length})`
                      : tab === "Completed"
                      ? "(3)"
                      : "(0)"}
                  </button>
                )
              )}

            </div>

          </section>

          {/* ====================================== */}
          {/* Mission List */}
          {/* ====================================== */}

          {activeTab !== "Active" ? (

            <Card className="missions-empty-card">

              No {activeTab.toLowerCase()} missions to show
              right now.

            </Card>

          ) : acceptedList.length === 0 ? (

            <Card className="missions-empty-card">

              You currently have no active accepted missions.
              Browse Available Missions to claim a task!

            </Card>

          ) : (

            <section className="missions-list">

              {acceptedList.map((mission) => {

                const isExpanded =
                  expandedId === mission.id;

                const steps = [
                  {
                    step: 1,
                    label: "Accepted",
                  },
                  {
                    step: 2,
                    label: "On the Way",
                  },
                  {
                    step: 3,
                    label: "Pickup Done",
                  },
                  {
                    step: 4,
                    label: "Delivered",
                  },
                ];

                return (

                  <motion.div
                    key={mission.id}
                    initial={{
                      opacity: 0,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="mission-card"
                  >

                    {/* ============================ */}
                    {/* Mission Header */}
                    {/* ============================ */}

                    <div className="mission-card-header">

                      <div className="mission-header-info">

                        <div className="mission-badges">

                          <span className="mission-status-badge">

                            {mission.stepLabel}

                          </span>

                          <span className="mission-points-badge">

                            +{mission.rewardPoints} pts

                          </span>

                        </div>

                        <h3 className="mission-title">

                          {mission.title}

                        </h3>

                        <p className="mission-meta">

                          NGO:
                          <span className="mission-ngo-name">

                            {mission.ngoName}

                          </span>

                          • ETA:

                          <span className="mission-eta">

                            {mission.eta}

                          </span>

                        </p>

                      </div>

                      <div className="mission-header-actions">

                        <Link to="/messages">

                          <Button
                            variant="outline"
                            size="sm"
                            icon={MessageSquare}
                            className="contact-button"
                          >
                            Contact NGO
                          </Button>

                        </Link>

                        <Link to="/navigation">

                          <Button
                            variant="primary"
                            size="sm"
                            icon={Navigation}
                            className="navigate-button"
                          >
                            Navigate
                          </Button>

                        </Link>

                        <button
                          onClick={() =>
                            toggleExpand(mission.id)
                          }
                          className="expand-button"
                          title="Toggle details"
                        >

                          {isExpanded ? (
                            <ChevronUp className="expand-icon" />
                          ) : (
                            <ChevronDown className="expand-icon" />
                          )}

                        </button>

                      </div>

                    </div>

                    {/* ============================ */}
                    {/* Progress Stepper */}
                    {/* ============================ */}

                    <div className="mission-stepper">

                      <div className="stepper-container">

                        <div className="stepper-line" />

                        <div
                          className="stepper-progress"
                          style={{
                            width: `${
                              ((mission.currentStep - 1) /
                                (steps.length - 1)) *
                              100
                            }%`,
                          }}
                        />

                        {steps.map((step) => {
                          const isDone =
                            mission.currentStep >=
                            step.step;

                          const isCurrent =
                            mission.currentStep ===
                            step.step;

                          return (

                            <div
                              key={step.step}
                              className="step-item"
                            >                              <div
                                className={`step-circle ${
                                  isDone
                                    ? "step-circle-completed"
                                    : ""
                                } ${
                                  isCurrent
                                    ? "step-circle-current"
                                    : ""
                                }`}
                              >
                                {isDone
                                  ? "✓"
                                  : step.step}
                              </div>

                              <span
                                className={`step-label ${
                                  isDone
                                    ? "step-label-completed"
                                    : ""
                                }`}
                              >
                                {step.label}
                              </span>

                            </div>

                          );

                        })}

                      </div>

                    </div>

                    {/* ============================ */}
                    {/* Expandable Details */}
                    {/* ============================ */}

                    <AnimatePresence>

                      {isExpanded && (

                        <motion.div
                          initial={{
                            opacity: 0,
                            height: 0,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                          }}
                          className="mission-details"
                        >

                          <div className="mission-info-grid">

                            <div className="mission-info-card">

                              <span className="mission-info-label">

                                Pickup Info ({mission.pickupTime})

                              </span>

                              <p className="mission-info-title">

                                {mission.pickupAddress}

                              </p>

                              <p className="mission-info-text">

                                Contact:
                                {" "}
                                {mission.ngoPerson}
                                {" "}
                                ({mission.ngoContact})

                              </p>

                            </div>

                            <div className="mission-info-card">

                              <span className="mission-info-label">

                                Drop-off Info ({mission.dropTime})

                              </span>

                              <p className="mission-info-title">

                                {mission.dropAddress}

                              </p>

                              <p className="mission-info-text">

                                Load Specs:
                                {" "}
                                {mission.weight}

                              </p>

                            </div>

                          </div>

                          <div className="instructions-card">

                            <Info className="instructions-icon" />

                            <div>

                              <span className="instructions-title">

                                Special Instructions:

                              </span>

                              <p className="instructions-text">

                                "{mission.instructions}"

                              </p>

                            </div>

                          </div>

                          <div className="mission-footer">

                            <button
                              onClick={() =>
                                setCancelModalId(
                                  mission.id
                                )
                              }
                              className="cancel-mission-button"
                            >

                              <XCircle className="cancel-icon" />

                              <span>

                                Cancel Mission

                              </span>

                            </button>

                            <span className="mission-id">

                              Mission ID:
                              {" "}
                              {mission.id}

                            </span>

                          </div>

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </motion.div>

                );

              })}

            </section>

          )}

          {/* ============================ */}
          {/* Cancel Confirmation Modal */}
          {/* ============================ */}

          {cancelModalId && (

            <div className="cancel-modal-overlay">

              <motion.div
                initial={{
                  scale: 0.95,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                className="cancel-modal"
              >

                <div className="cancel-modal-header">

                  <AlertCircle className="cancel-alert-icon" />

                  <h3 className="cancel-modal-title">

                    Cancel Accepted Mission?

                  </h3>

                </div>

                <p className="cancel-modal-description">

                  Are you sure you want to cancel this
                  accepted mission? The task will be returned
                  to the Available Missions pool for other
                  volunteers.

                </p>

                <div className="cancel-modal-actions">

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCancelModalId(null)
                    }
                  >

                    Keep Mission

                  </Button>

                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      handleCancelMission(
                        cancelModalId
                      )
                    }
                    className="confirm-cancel-button"
                  >

                    Confirm Cancel

                  </Button>

                </div>

              </motion.div>

            </div>

          )}

        </div>
              </DashboardContainer>

    </DashboardLayout>

  );

}

export default AcceptedMissionsPage;