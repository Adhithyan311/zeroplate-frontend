import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Star,
  Phone,
  Plus,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

const defaultVolunteers = [
  {
    id: "VOL-101",
    name: "Arjun Kumar",
    vehicle: "Electric Scooter",
    status: "Available",
    statusLevel: "available",
    completedMissions: 48,
    hoursContributed: "120 hrs",
    rating: 4.9,
    phone: "+91 98765 43210",
    email: "arjun.kumar@email.com",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "VOL-102",
    name: "Ramesh P.",
    vehicle: "Mini Van",
    status: "On Mission",
    statusLevel: "on_mission",
    completedMissions: 62,
    hoursContributed: "165 hrs",
    rating: 4.8,
    phone: "+91 98765 88888",
    email: "ramesh.p@email.com",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "VOL-103",
    name: "Sneha R.",
    vehicle: "Motorbike",
    status: "Available",
    statusLevel: "available",
    completedMissions: 35,
    hoursContributed: "90 hrs",
    rating: 4.95,
    phone: "+91 98765 99999",
    email: "sneha.r@email.com",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "VOL-104",
    name: "Vikas T.",
    vehicle: "Bicycle",
    status: "Offline",
    statusLevel: "offline",
    completedMissions: 22,
    hoursContributed: "55 hrs",
    rating: 4.7,
    phone: "+91 98765 77777",
    email: "vikas.t@email.com",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  },
];

function VolunteerManagementPage({
  volunteersData = defaultVolunteers,
}) {

  const [volunteers] = useState(volunteersData);

  const [searchQuery, setSearchQuery] = useState("");

  const filtered = volunteers.filter((v) => {

    return (

      v.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||

      v.vehicle
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

    );

  });

  return (

    <DashboardLayout
      role="ngo"
      roleTag="NGO Portal"
    >

      <DashboardContainer
        maxWidth="max-w-7xl"
      >

        <div className="volunteer-page">

          {/* ============================================ */}
          {/* Page Header */}
          {/* ============================================ */}

          <section className="page-header">

            <div className="page-header-content">

              <h1 className="page-title">

                Volunteer Management

              </h1>

              <p className="page-description">

                Manage active NGO volunteers, mission assignments,
                availability, and performance.

              </p>

            </div>

            <Button
              variant="primary"
              size="md"
              icon={Plus}
              className="onboard-button"
            >
              Onboard Volunteer
            </Button>

          </section>

          {/* ============================================ */}
          {/* Search */}
          {/* ============================================ */}

          <Card className="search-card">

            <div className="search-wrapper">

              <Search className="search-icon" />

              <input
                type="text"
                placeholder="Search volunteer name, vehicle..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="search-input"
              />

            </div>

          </Card>

          {/* ============================================ */}
          {/* Volunteer Cards */}
          {/* ============================================ */}

          <section className="volunteer-grid">

            {filtered.map((v) => (

              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                className="volunteer-card"
              >
                                <div className="volunteer-card-body">

                  <div className="volunteer-card-top">

                    <span
                      className={`status-badge ${
                        v.statusLevel === "available"
                          ? "status-available"
                          : v.statusLevel === "on_mission"
                          ? "status-mission"
                          : "status-offline"
                      }`}
                    >
                      {v.status}
                    </span>

                    <span className="rating-badge">

                      <Star className="rating-icon" />

                      {v.rating} Rating

                    </span>

                  </div>

                  <div className="volunteer-profile">

                    <img
                      src={v.avatar}
                      alt={v.name}
                      className="volunteer-avatar"
                    />

                    <div className="volunteer-info">

                      <h3 className="volunteer-name">

                        {v.name}

                      </h3>

                      <p className="volunteer-vehicle">

                        Vehicle:

                        <span className="vehicle-name">

                          {v.vehicle}

                        </span>

                      </p>

                    </div>

                  </div>

                  <div className="volunteer-stats">

                    <div className="stat-item">

                      <span className="stat-label">

                        Missions Done

                      </span>

                      <span className="stat-value">

                        {v.completedMissions}

                      </span>

                    </div>

                    <div className="stat-item">

                      <span className="stat-label">

                        Hours Contributed

                      </span>

                      <span className="stat-value success">

                        {v.hoursContributed}

                      </span>

                    </div>

                  </div>

                </div>

                <div className="volunteer-card-footer">

                  <span className="contact-number">

                    <Phone className="contact-icon" />

                    {v.phone}

                  </span>

                  <Button
                    variant="primary"
                    size="sm"
                    className="assign-button"
                  >
                    Assign Mission
                  </Button>

                </div>

              </motion.div>

            ))}

          </section>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default VolunteerManagementPage;