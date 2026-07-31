import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  MapPin,
  Navigation,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./AvailableMissionsPage.css";

const initialAvailableMissions = [
  {
    id: "M-101",
    foodType: "Cooked Meals Pickup (150 Meals)",
    donorName: "Kerala Food Bank",
    pickupLocation: "MG Road, North End, Kochi",
    dropLocation: "Community Shelter, Kadavanthra",
    distance: "2.4 km",
    distanceKm: 2.4,
    estimatedTime: "45 min",
    priority: "High Priority",
    priorityLevel: "high",
    rewardPoints: 120,
    expiresIn: "Expires in 35 mins",
    category: "Cooked Meals",
  },
  {
    id: "M-102",
    foodType: "Fresh Produce & Vegetables (40 kg)",
    donorName: "Hope Foundation",
    pickupLocation: "Kaloor Wholesale Market, Kochi",
    dropLocation: "Anand Haven Orphanage, Edappally",
    distance: "3.1 km",
    distanceKm: 3.1,
    estimatedTime: "1 hr",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 80,
    expiresIn: "Expires in 3 hrs",
    category: "Fresh Produce",
  },
  {
    id: "M-103",
    foodType: "Bakery & Bread Items (60 Packs)",
    donorName: "Food Warriors",
    pickupLocation: "Panampilly Nagar, Kochi",
    dropLocation: "Elder Care Home, Vyttila",
    distance: "4.2 km",
    distanceKm: 4.2,
    estimatedTime: "2 hrs",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 60,
    expiresIn: "Expires in 2 hrs",
    category: "Bakery",
  },
  {
    id: "M-104",
    foodType: "Packaged Meal Kits (80 Boxes)",
    donorName: "Helping Hands NGO",
    pickupLocation: "Infopark Campus, Kakkanad",
    dropLocation: "Peace Mission Home, Aluva",
    distance: "5.6 km",
    distanceKm: 5.6,
    estimatedTime: "2.5 hrs",
    priority: "Low Priority",
    priorityLevel: "low",
    rewardPoints: 50,
    expiresIn: "Expires in 5 hrs",
    category: "Packaged",
  },
  {
    id: "M-105",
    foodType: "Banquet Excess Buffet Food (200 Servings)",
    donorName: "Grand Palace Hotel",
    pickupLocation: "Marine Drive, Kochi",
    dropLocation: "City Destitute Rehabilitation Center",
    distance: "1.8 km",
    distanceKm: 1.8,
    estimatedTime: "30 min",
    priority: "High Priority",
    priorityLevel: "high",
    rewardPoints: 160,
    expiresIn: "Expires in 25 mins",
    category: "Cooked Meals",
  },
  {
    id: "M-106",
    foodType: "Dairy & Milk Products (50 Crates)",
    donorName: "Metro Supermarket",
    pickupLocation: "Palarivattom, Kochi",
    dropLocation: "St. Joseph Children's Home",
    distance: "3.8 km",
    distanceKm: 3.8,
    estimatedTime: "1.5 hrs",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 90,
    expiresIn: "Expires in 1.5 hrs",
    category: "Fresh Produce",
  },
];

function AvailableMissionsPage({
  missionsData = initialAvailableMissions,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All");
  const [priorityFilter, setPriorityFilter] =
    useState("All");
  const [sortBy, setSortBy] =
    useState("nearest");
  const [acceptedMissions, setAcceptedMissions] =
    useState({});

  // Filter & Search Logic
  const filteredMissions = missionsData
    .filter((m) => {
      const matchesSearch =
        m.foodType
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        m.donorName
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        m.pickupLocation
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        m.category === categoryFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        m.priorityLevel === priorityFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPriority
      );
    })
    .sort((a, b) => {
      if (sortBy === "nearest")
        return a.distanceKm - b.distanceKm;

      if (sortBy === "reward")
        return b.rewardPoints - a.rewardPoints;

      return 0;
    });

  const handleAcceptMission = (id) => {
    setAcceptedMissions((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const getPriorityBadge = (level) => {
    switch (level) {
      case "high":
        return "priority-high";

      case "medium":
        return "priority-medium";

      case "low":
      default:
        return "priority-low";
    }
  };

  return (
    <DashboardLayout
      role="volunteer"
      roleTag="Volunteer Portal"
    >
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="available-missions-page">

          {/* ====================================== */}
          {/* Header */}
          {/* ====================================== */}

          <section className="missions-header">

            <div className="missions-header-content">

              <h1 className="missions-title">
                Available Missions
              </h1>

              <p className="missions-description">
                Browse and accept urgent food rescue
                missions in your area.
              </p>

            </div>

            <div className="missions-count-wrapper">

              <span className="missions-count-badge">
                {filteredMissions.length} Missions Open
              </span>

            </div>

          </section>

          {/* ====================================== */}
          {/* Search & Filters */}
          {/* ====================================== */}

          <Card className="filters-card">

            <div className="filters-container">

              {/* Search */}

              <div className="search-box">

                <Search className="search-icon" />

                <input
                  type="text"
                  placeholder="Search food, NGO, location..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="search-input"
                />

              </div>

              {/* Filters */}

              <div className="filters-group">

                <div className="filters-label">

                  <Filter className="filter-icon" />

                  <span>Filters:</span>

                </div>

                <select
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value)
                  }
                  className="filter-select"
                >

                  <option value="All">
                    All Categories
                  </option>

                  <option value="Cooked Meals">
                    Cooked Meals
                  </option>

                  <option value="Fresh Produce">
                    Fresh Produce
                  </option>

                  <option value="Bakery">
                    Bakery
                  </option>

                  <option value="Packaged">
                    Packaged
                  </option>

                </select>

                <select
                  value={priorityFilter}
                  onChange={(e) =>
                    setPriorityFilter(e.target.value)
                  }
                  className="filter-select"
                >

                  <option value="All">
                    All Priorities
                  </option>

                  <option value="high">
                    High Priority
                  </option>

                  <option value="medium">
                    Medium Priority
                  </option>

                  <option value="low">
                    Low Priority
                  </option>

                </select>

                <div className="filters-divider" />

                <div className="sort-group">

                  <ArrowUpDown className="sort-icon" />

                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value)
                    }
                    className="filter-select"
                  >

                    <option value="nearest">
                      Sort by: Nearest
                    </option>

                    <option value="reward">
                      Sort by: Highest Reward
                    </option>

                  </select>

                </div>

              </div>

            </div>

          </Card>

          {/* ====================================== */}
          {/* Mission Cards */}
          {/* ====================================== */}

          <section className="missions-grid">

            {filteredMissions.map((mission) => {

              const isAccepted =
                acceptedMissions[mission.id];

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
                  whileHover={{
                    y: -2,
                  }}
                  className="mission-card"
                >
                                    <div>

                    {/* ============================ */}
                    {/* Card Header */}
                    {/* ============================ */}

                    <div className="mission-card-header">

                      <span
                        className={`priority-badge ${getPriorityBadge(
                          mission.priorityLevel
                        )}`}
                      >

                        {mission.priority}

                      </span>

                      <div className="reward-badge">

                        <Award className="reward-icon" />

                        <span>

                          +{mission.rewardPoints} pts

                        </span>

                      </div>

                    </div>

                    {/* ============================ */}
                    {/* Mission Info */}
                    {/* ============================ */}

                    <h3 className="mission-title">

                      {mission.foodType}

                    </h3>

                    <p className="mission-meta">

                      Donor:

                      <span className="donor-name">

                        {mission.donorName}

                      </span>

                      •

                      <span className="mission-expiry">

                        {mission.expiresIn}

                      </span>

                    </p>

                    {/* ============================ */}
                    {/* Locations */}
                    {/* ============================ */}

                    <div className="locations-card">

                      <div className="location-item">

                        <MapPin className="location-icon pickup-icon" />

                        <div>

                          <span className="location-label">

                            Pickup Location

                          </span>

                          <span className="location-value">

                            {mission.pickupLocation}

                          </span>

                        </div>

                      </div>

                      <div className="location-item">

                        <Navigation className="location-icon drop-icon" />

                        <div>

                          <span className="location-label">

                            Drop-off Location

                          </span>

                          <span className="location-value">

                            {mission.dropLocation}

                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                  {/* ============================ */}
                  {/* Footer */}
                  {/* ============================ */}

                  <div className="mission-footer">

                    <div className="mission-stats">

                      <span>

                        Distance:
                        {" "}
                        {mission.distance}

                      </span>

                      <span>

                        Est. Time:
                        {" "}
                        {mission.estimatedTime}

                      </span>

                    </div>

                    <Button
                      variant={
                        isAccepted
                          ? "secondary"
                          : "primary"
                      }
                      size="md"
                      disabled={isAccepted}
                      onClick={() =>
                        handleAcceptMission(mission.id)
                      }
                      icon={
                        isAccepted
                          ? CheckCircle2
                          : undefined
                      }
                      className={`accept-button ${
                        isAccepted
                          ? "accept-button-success"
                          : "accept-button-primary"
                      }`}
                    >

                      {isAccepted
                        ? "Mission Accepted"
                        : "Accept Mission"}

                    </Button>

                  </div>

                </motion.div>

              );

            })}

          </section>

          {/* ====================================== */}
          {/* Pagination */}
          {/* ====================================== */}

          <section className="pagination-section">

            <span className="pagination-info">

              Showing 1 to {filteredMissions.length} of{" "}
              {filteredMissions.length} missions

            </span>

            <div className="pagination-controls">

              <button
                disabled
                className="pagination-button pagination-disabled"
              >

                <ChevronLeft className="pagination-icon" />

              </button>

              <button className="pagination-button pagination-active">

                1

              </button>

              <button className="pagination-button">

                2

              </button>

              <button className="pagination-button">

                <ChevronRight className="pagination-icon" />

              </button>

            </div>

          </section>

        </div>
              </DashboardContainer>
    </DashboardLayout>
  );
}

export default AvailableMissionsPage;