import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Star,
  ShieldCheck,
  Phone,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";

import "./VolunteersPage.css";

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

function VolunteersPage({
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
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="volunteers-page">

          {/* Header */}

          <div className="volunteers-header">

            <div>

              <h1 className="volunteers-title">
                Platform Volunteer Network
              </h1>

              <p className="volunteers-description">
                Inspect volunteer ratings,
                availability,
                completed rescue missions,
                and performance.
              </p>

            </div>

            <span className="volunteers-count-badge">
              {volunteers.length} Volunteers Active
            </span>

          </div>

          {/* Search */}

          <Card className="volunteers-search-card">

            <div className="volunteers-search">

              <Search className="volunteers-search-icon" />

              <input
                type="text"
                placeholder="Search volunteer name, vehicle..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="volunteers-search-input"
              />

            </div>

          </Card>

          {/* Volunteers Grid */}

          <div className="volunteers-grid">
                        {filtered.map((v) => (

              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                className="volunteers-card"
              >

                <div className="volunteers-card-content">

                  <div className="volunteers-card-header">

                    <span
                      className={`volunteers-status volunteers-status-${v.statusLevel}`}
                    >
                      {v.status}
                    </span>

                    <span className="volunteers-rating">

                      <Star className="volunteers-rating-icon" />

                      {v.rating} Rating

                    </span>

                  </div>

                  <div className="volunteers-profile">

                    <img
                      src={v.avatar}
                      alt={v.name}
                      className="volunteers-avatar"
                    />

                    <div>

                      <h3 className="volunteers-name">
                        {v.name}
                      </h3>

                      <p className="volunteers-vehicle">

                        Vehicle:&nbsp;

                        <span className="volunteers-vehicle-value">
                          {v.vehicle}
                        </span>

                      </p>

                    </div>

                  </div>

                  <div className="volunteers-stats">

                    <div className="volunteers-stat">

                      <span className="volunteers-stat-label">
                        Missions Done
                      </span>

                      <span className="volunteers-stat-value">
                        {v.completedMissions}
                      </span>

                    </div>

                    <div className="volunteers-stat">

                      <span className="volunteers-stat-label">
                        Hours Contributed
                      </span>

                      <span className="volunteers-stat-hours">
                        {v.hoursContributed}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="volunteers-footer">

                  <span className="volunteers-phone">

                    <Phone className="volunteers-phone-icon" />

                    {v.phone}

                  </span>

                  <span className="volunteers-verified">

                    <ShieldCheck className="volunteers-verified-icon" />

                    Verified Rescuer

                  </span>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>
  );
}

export default VolunteersPage;