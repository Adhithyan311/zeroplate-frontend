import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  AlertTriangle,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  Warehouse,
  Leaf,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./FoodInventoryPage.css";

const defaultInventoryItems = [
  {
    id: "INV-101",
    item: "Cooked Buffet Meals",
    category: "Cooked Meals",
    stock: "180 kg",
    location: "Cold Storage Room A",
    expiresIn: "1.5 hours",
    status: "Critical Expiry",
    statusLevel: "critical",
  },
  {
    id: "INV-102",
    item: "Fresh Produce & Vegetables",
    category: "Fresh Produce",
    stock: "140 kg",
    location: "Chilled Rack B-2",
    expiresIn: "24 hours",
    status: "Good Stock",
    statusLevel: "good",
  },
  {
    id: "INV-103",
    item: "Assorted Bakery Pastries",
    category: "Bakery",
    stock: "80 kg",
    location: "Dry Storage Pantry",
    expiresIn: "4 hours",
    status: "Expiring Soon",
    statusLevel: "warning",
  },
  {
    id: "INV-104",
    item: "Packaged Relief Meal Kits",
    category: "Packaged",
    stock: "50 kg",
    location: "Main Warehouse Shelf 1",
    expiresIn: "7 days",
    status: "Good Stock",
    statusLevel: "good",
  },
  {
    id: "INV-105",
    item: "Dairy Milk Crates",
    category: "Fresh Produce",
    stock: "60 kg",
    location: "Chilled Refrigerator C",
    expiresIn: "8 hours",
    status: "Expiring Soon",
    statusLevel: "warning",
  },
];

function FoodInventoryPage({
  inventoryData = defaultInventoryItems,
}) {
  const [items] = useState(inventoryData);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filtered = items.filter((i) => {
    const matchesSearch =
      i.item.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      i.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout role="ngo" roleTag="NGO Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="inventory-page">

          {/* ================= HEADER ================= */}

          <div className="inventory-header">

            <div className="inventory-title">

              <div className="inventory-icon">

                <Warehouse />

              </div>

              <div>

                <h1>
                  Food Inventory
                </h1>

                <p>
                  Monitor stock levels, track food expiry and manage shelter inventory.
                </p>

              </div>

            </div>

            <Button
              variant="primary"
              size="md"
              icon={Plus}
              className="inventory-add-btn"
            >
              Add Manual Entry
            </Button>

          </div>

          {/* ================= SUMMARY ================= */}

          <div className="inventory-stats">

            <Card className="stat-card">

              <div className="stat-content">

                <div>

                  <p className="stat-label">
                    Total Stock Level
                  </p>

                  <h3 className="stat-number">
                    450 kg
                  </h3>

                </div>

                <div className="stat-icon blue">

                  <Package />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-content">

                <div>

                  <p className="stat-label">
                    Critical Expiry
                  </p>

                  <h3 className="stat-number red">
                    180 kg
                  </h3>

                </div>

                <div className="stat-icon red">

                  <AlertTriangle />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-content">

                <div>

                  <p className="stat-label">
                    Expiring Soon
                  </p>

                  <h3 className="stat-number amber">
                    140 kg
                  </h3>

                </div>

                <div className="stat-icon amber">

                  <Clock />

                </div>

              </div>

            </Card>

            <Card className="stat-card">

              <div className="stat-content">

                <div>

                  <p className="stat-label">
                    Value Rescued
                  </p>

                  <h3 className="stat-number green">
                    ₹35,000
                  </h3>

                </div>

                <div className="stat-icon green">

                  <Leaf />

                </div>

              </div>

            </Card>

          </div>

          {/* ================= SEARCH ================= */}

          <Card className="inventory-search-card">

            <div className="inventory-search">

              <div className="search-box">

                <Search className="search-icon" />

                <input
                  type="text"
                  placeholder="Search item or storage location..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="search-input"
                />

              </div>

              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
                className="category-select"
              >
                <option value="All">All Categories</option>
                <option value="Cooked Meals">Cooked Meals</option>
                <option value="Fresh Produce">Fresh Produce</option>
                <option value="Bakery">Bakery</option>
                <option value="Packaged">Packaged</option>
              </select>

            </div>

          </Card>

          {/* ================= INVENTORY TABLE ================= */}

          <Card className="inventory-table-card">

            <div className="inventory-table-wrapper">

              <table className="inventory-table">

                <thead>

                  <tr>

                    <th>Item / Category</th>
                    <th>Stock Level</th>
                    <th>Storage Location</th>
                    <th>Expiry Countdown</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>

                  </tr>

                </thead>

                <tbody>
                                    {filtered.map((item) => (

                    <motion.tr
                      key={item.id}
                      whileHover={{
                        backgroundColor: "#f8fafc",
                      }}
                      className="inventory-row"
                    >

                      {/* ================= ITEM ================= */}

                      <td>

                        <div className="item-info">

                          <div className="item-icon">

                            <Package />

                          </div>

                          <div>

                            <h4 className="item-name">
                              {item.item}
                            </h4>

                            <p className="item-category">
                              {item.category}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* ================= STOCK ================= */}

                      <td>

                        <span className="stock-value">

                          {item.stock}

                        </span>

                      </td>

                      {/* ================= LOCATION ================= */}

                      <td>

                        <span className="location-value">

                          {item.location}

                        </span>

                      </td>

                      {/* ================= EXPIRY ================= */}

                      <td>

                        <div className="expiry-info">

                          <Clock className="expiry-icon" />

                          <span>

                            {item.expiresIn}

                          </span>

                        </div>

                      </td>

                      {/* ================= STATUS ================= */}

                      <td>

                        <span
                          className={`status-badge ${item.statusLevel}`}
                        >

                          {item.status}

                        </span>

                      </td>

                      {/* ================= ACTIONS ================= */}

                      <td className="action-column">

                        <Button
                          size="sm"
                          variant="secondary"
                          className="distribute-btn"
                        >

                          Distribute

                        </Button>

                      </td>

                    </motion.tr>

                  ))}

                </tbody>

              </table>

            </div>

          </Card>

        </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default FoodInventoryPage;