import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  UserCheck,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./IncomingDonationsPage.css";

const defaultIncomingDonations = [
  {
    id: "DON-201",
    foodTitle: "180 Cooked Buffet Meals",
    donorName: "Grand Palace Hotel",
    pickupLocation: "Marine Drive, Kochi",
    quantity: "180 Packs",
    expiresIn: "Expires in 45 mins",
    priority: "High Priority",
    priorityLevel: "high",
    category: "Cooked Meals",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80",
    status: "Pending Review",
  },
  {
    id: "DON-202",
    foodTitle: "Fresh Fruit Crates (50 kg)",
    donorName: "Metro Supermarket",
    pickupLocation: "Palarivattom, Kochi",
    quantity: "50 kg",
    expiresIn: "Expires in 2 hrs",
    priority: "Medium Priority",
    priorityLevel: "medium",
    category: "Fresh Produce",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=150&q=80",
    status: "Pending Review",
  },
];

function IncomingDonationsPage({
  donationsData = defaultIncomingDonations,
}) {
  const [donations, setDonations] = useState(donationsData);

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [assignedStatus, setAssignedStatus] = useState({});

  const handleApprove = (id, volunteer) => {
    setAssignedStatus((prev) => ({
      ...prev,
      [id]: {
        approved: true,
        volunteer: volunteer || "Arjun Kumar (Scooter)",
      },
    }));
  };

  const handleReject = (id) => {
    setDonations((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const filtered = donations.filter((item) => {
    const matchesSearch =
      item.foodTitle
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      item.donorName
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      item.category === categoryFilter;

    const matchesPriority =
      priorityFilter === "All" ||
      item.priorityLevel === priorityFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPriority
    );
  });

  return (
    <DashboardLayout role="ngo" roleTag="NGO Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="incoming-page">

          {/* ================= HEADER ================= */}

          <div className="incoming-header">

            <div>

              <h1 className="incoming-title">
                Incoming Donations
              </h1>

              <p className="incoming-subtitle">
                Review, approve and assign volunteers for
                incoming surplus food donations.
              </p>

            </div>

            <span className="pending-badge">
              {filtered.length} Donations Pending
            </span>

          </div>

          {/* ================= SEARCH ================= */}

          <Card className="incoming-search-card">

            <div className="incoming-search">

              <div className="search-box">

                <Search className="search-icon" />

                <input
                  type="text"
                  placeholder="Search food title or donor..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="search-input"
                />

              </div>

              <div className="filter-group">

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

              </div>

            </div>

          </Card>

          {/* Donation cards start in Part 1B */}

          <div className="donations-grid">
            <AnimatePresence>
                            {filtered.map((item) => {

                const assigned = assignedStatus[item.id];

                return (

                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -80 }}
                    whileHover={{ y: -4 }}
                    className="donation-card"
                  >

                    <div className="donation-body">

                      {/* ================= TOP ================= */}

                      <div className="donation-top">

                        <span
                          className={`priority-badge ${item.priorityLevel}`}
                        >
                          {item.priority}
                        </span>

                        <span className="expiry-text">

                          <Clock className="expiry-icon" />

                          {item.expiresIn}

                        </span>

                      </div>

                      {/* ================= FOOD ================= */}

                      <div className="food-info">

                        <img
                          src={item.image}
                          alt={item.foodTitle}
                          className="food-image"
                        />

                        <div>

                          <h3 className="food-title">

                            {item.foodTitle}

                          </h3>

                          <p className="donor-name">

                            Donor :

                            <span>

                              {item.donorName}

                            </span>

                          </p>

                        </div>

                      </div>

                      {/* ================= DETAILS ================= */}

                      <div className="pickup-card">

                        <div className="pickup-row">

                          <MapPin className="pickup-icon" />

                          <span>

                            {item.pickupLocation}

                          </span>

                        </div>

                        <p className="quantity-text">

                          Quantity :

                          <strong>

                            {item.quantity}

                          </strong>

                        </p>

                      </div>

                    </div>

                    {/* ================= ACTIONS ================= */}

                    <div className="donation-footer">

                      {assigned?.approved ? (

                        <div className="approved-box">

                          <span className="approved-left">

                            <CheckCircle2 />

                            Approved & Assigned

                          </span>

                          <span className="approved-user">

                            {assigned.volunteer}

                          </span>

                        </div>

                      ) : (

                        <>                          <button
                            className="reject-btn"
                            onClick={() => handleReject(item.id)}
                          >
                            <XCircle className="btn-icon" />
                            Reject
                          </button>

                          <Button
                            variant="primary"
                            size="sm"
                            icon={UserCheck}
                            onClick={() => handleApprove(item.id)}
                            className="approve-btn"
                          >
                            Approve & Assign
                          </Button>

                        </>

                      )}

                    </div>

                  </motion.div>

                );

              })}

            </AnimatePresence>

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default IncomingDonationsPage;