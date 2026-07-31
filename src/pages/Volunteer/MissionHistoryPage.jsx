import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Award,
  CheckCircle2,
  FileText,
  Download,
  ChevronLeft,
  ChevronRight,
  Utensils,
  Star,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import StatisticCard from "../../components/common/StatisticCard";

import "./MissionHistoryPage.css";

const historyStats = [
  {
    title: "Missions Completed",
    value: "42",
    trend: "+6 this month",
    icon: CheckCircle2,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Meals Rescued",
    value: "856",
    trend: "+120 this month",
    icon: Utensils,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Points Earned",
    value: "3,450",
    trend: "+450 pts this month",
    icon: Award,
    iconBg: "bg-amber-50 text-amber-600",
  },
  {
    title: "Success Rate",
    value: "98.5%",
    trend: "Top 5% Volunteer",
    icon: Star,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
];

const initialHistoryData = [
  {
    id: "HIS-201",
    mission: "Cooked Meals Pickup (120 Meals)",
    ngo: "Kerala Food Bank",
    date: "14 Jul 2026",
    time: "10:30 AM",
    mealsRescued: 120,
    status: "Completed",
    points: 120,
    certificateId: "CERT-9021",
  },
  {
    id: "HIS-202",
    mission: "Fresh Produce & Vegetables (35 kg)",
    ngo: "Hope Foundation",
    date: "12 Jul 2026",
    time: "02:15 PM",
    mealsRescued: 70,
    status: "Completed",
    points: 80,
    certificateId: "CERT-8840",
  },
  {
    id: "HIS-203",
    mission: "Bakery Items Surplus (50 Packs)",
    ngo: "Food Warriors",
    date: "09 Jul 2026",
    time: "05:00 PM",
    mealsRescued: 50,
    status: "Completed",
    points: 60,
    certificateId: "CERT-8712",
  },
  {
    id: "HIS-204",
    mission: "Wedding Catering Food Surplus",
    ngo: "Care & Share NGO",
    date: "05 Jul 2026",
    time: "11:45 PM",
    mealsRescued: 200,
    status: "Completed",
    points: 180,
    certificateId: "CERT-8601",
  },
  {
    id: "HIS-205",
    mission: "Packaged Snacks & Milk Kits",
    ngo: "Helping Hands",
    date: "01 Jul 2026",
    time: "03:30 PM",
    mealsRescued: 0,
    status: "Cancelled",
    points: 0,
    certificateId: null,
  },
];

function MissionHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeCert, setActiveCert] = useState(null);

  const filteredHistory = initialHistoryData.filter((item) => {
    const matchesSearch =
      item.mission
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.ngo
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout
      role="volunteer"
      roleTag="Volunteer Portal"
    >
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="mission-history-page">

          {/* ================================= */}
          {/* Header */}
          {/* ================================= */}

          <div className="history-header">

            <h1 className="history-title">

              Mission History

            </h1>

            <p className="history-description">

              View your past rescue missions,
              impact logs, and official certificates.

            </p>

          </div>

          {/* ================================= */}
          {/* Statistics */}
          {/* ================================= */}

          <div className="history-statistics-grid">

            {historyStats.map((st, idx) => (

              <StatisticCard
                key={idx}
                title={st.title}
                value={st.value}
                trend={st.trend}
                icon={st.icon}
                iconBg={st.iconBg}
              />

            ))}

          </div>

          {/* ================================= */}
          {/* Search & Filters */}
          {/* ================================= */}

          <Card className="history-filter-card">

            <div className="history-filter-container">

              <div className="history-search-wrapper">

                <Search className="history-search-icon" />

                <input
                  type="text"
                  placeholder="Search history by mission or NGO..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="history-search-input"
                />

              </div>

              <div className="history-filter-group">

                <div className="history-filter-label">

                  <Filter className="history-filter-icon" />

                  <span>

                    Status:

                  </span>

                </div>

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="history-filter-select"
                >

                  <option value="All">

                    All Status

                  </option>

                  <option value="Completed">

                    Completed

                  </option>

                  <option value="Cancelled">

                    Cancelled

                  </option>

                </select>

              </div>

            </div>

          </Card>

          {/* ================================= */}
          {/* History Table */}
          {/* ================================= */}

          <Card className="history-table-card">

            <div className="history-table-wrapper">

              <table className="history-table">

                <thead className="history-table-head">

                  <tr>

                    <th>

                      Mission & Type

                    </th>

                    <th>

                      NGO / Organization

                    </th>

                    <th>

                      Date & Time

                    </th>

                    <th className="history-align-right">

                      Meals Rescued

                    </th>

                    <th>

                      Status

                    </th>

                    <th className="history-align-right">

                      Points

                    </th>

                    <th className="history-align-right">

                      Certificate

                    </th>

                  </tr>

                </thead>

                <tbody className="history-table-body">

                  {filteredHistory.map((row) => (

                    <tr
                      key={row.id}
                      className="history-table-row"
                    >

                      <td className="history-mission">

                        {row.mission}

                      </td>

                      <td className="history-ngo">

                        {row.ngo}

                      </td>

                      <td className="history-date">
                                                {row.date} • {row.time}

                      </td>

                      <td className="history-align-right history-meals">

                        {row.mealsRescued} meals

                      </td>

                      <td>

                        <span
                          className={`history-status-badge ${
                            row.status === "Completed"
                              ? "history-status-completed"
                              : "history-status-cancelled"
                          }`}
                        >

                          {row.status}

                        </span>

                      </td>

                      <td className="history-align-right history-points">

                        +{row.points} pts

                      </td>

                      <td className="history-align-right">

                        {row.certificateId ? (

                          <button
                            onClick={() =>
                              setActiveCert(row)
                            }
                            className="history-certificate-button"
                          >

                            <FileText className="history-certificate-icon" />

                            <span>

                              Certificate

                            </span>

                          </button>

                        ) : (

                          <span className="history-no-certificate">

                            N/A

                          </span>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* ================================= */}
            {/* Pagination */}
            {/* ================================= */}

            <div className="history-pagination">

              <span className="history-pagination-text">

                Showing {filteredHistory.length} of{" "}
                {initialHistoryData.length} records

              </span>

              <div className="history-pagination-controls">

                <button
                  disabled
                  className="history-pagination-button history-pagination-disabled"
                >

                  <ChevronLeft className="history-pagination-icon" />

                </button>

                <button className="history-pagination-button history-pagination-active">

                  1

                </button>

                <button className="history-pagination-button">

                  <ChevronRight className="history-pagination-icon" />

                </button>

              </div>

            </div>

          </Card>

          {/* ================================= */}
          {/* Certificate Modal */}
          {/* ================================= */}

          {activeCert && (

            <div className="certificate-modal-overlay">

              <motion.div
                initial={{
                  scale: 0.9,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                className="certificate-modal"
              >

                <div className="certificate-modal-glow" />

                <div className="certificate-modal-header">

                  <Award className="certificate-modal-award-icon" />

                  <span>

                    ZeroPlate AI Official Certificate

                  </span>

                </div>

                <div className="certificate-modal-title-section">

                  <h2 className="certificate-title">

                    Certificate of Food Rescue

                  </h2>

                  <p className="certificate-subtitle">

                    Presented to Volunteer

                  </p>

                  <h3 className="certificate-recipient">

                    Arjun Kumar

                  </h3>

                </div>

                <div className="certificate-details-card">

                  <p className="certificate-label">

                    In recognition of successfully rescuing

                  </p>

                  <p className="certificate-highlight">

                    {activeCert.mealsRescued} Meals for{" "}
                    {activeCert.ngo}

                  </p>

                  <p className="certificate-meta">                    Date: {activeCert.date} • Certificate ID:{" "}
                    {activeCert.certificateId}

                  </p>

                </div>

                <div className="certificate-modal-actions">

                  <button
                    onClick={() =>
                      setActiveCert(null)
                    }
                    className="certificate-close-button"
                  >

                    Close

                  </button>

                  <Button
                    variant="primary"
                    size="sm"
                    icon={Download}
                    onClick={() =>
                      alert(
                        "Downloading certificate PDF..."
                      )
                    }
                    className="certificate-download-button"
                  >

                    Download Certificate PDF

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

export default MissionHistoryPage;