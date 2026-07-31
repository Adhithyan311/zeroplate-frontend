import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";

import "./AdminDonationsPage.css";

const defaultAdminDonationsList = [
  {
    id: "DON-301",
    title: "180 Cooked Buffet Meals",
    donor: "Grand Palace Hotel",
    pickupLocation: "Marine Drive, Kochi",
    assignedNgo: "Kerala Food Bank",
    assignedVolunteer: "Arjun Kumar",
    date: "26 Jul, 2026",
    status: "Delivered",
    statusLevel: "completed",
    weight: "180 kg",
  },
  {
    id: "DON-302",
    title: "Fresh Fruit Crates (50 kg)",
    donor: "Metro Supermarket",
    pickupLocation: "Palarivattom, Kochi",
    assignedNgo: "Anand Haven Orphanage",
    assignedVolunteer: "Ramesh P.",
    date: "26 Jul, 2026",
    status: "In Transit",
    statusLevel: "in_transit",
    weight: "50 kg",
  },
  {
    id: "DON-303",
    title: "Assorted Bakery Bread (60 Packs)",
    donor: "Bakehouse Pastries",
    pickupLocation: "Panampilly Nagar, Kochi",
    assignedNgo: "Care & Share NGO",
    assignedVolunteer: "Sneha R.",
    date: "26 Jul, 2026",
    status: "Pending Dispatch",
    statusLevel: "pending",
    weight: "60 kg",
  },
  {
    id: "DON-304",
    title: "Packaged Meal Kits (100 Boxes)",
    donor: "Infopark Corporate Kitchen",
    pickupLocation: "Kakkanad, Kochi",
    assignedNgo: "Hope Welfare Trust",
    assignedVolunteer: "Vikas T.",
    date: "25 Jul, 2026",
    status: "Delivered",
    statusLevel: "completed",
    weight: "100 kg",
  },
];

function AdminDonationsPage({
  donationsData = defaultAdminDonationsList,
}) {
  const [donations] = useState(donationsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = donations.filter((d) => {
    const matchesSearch =
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.donor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.assignedNgo.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      d.statusLevel === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="admin-donations-page">

          {/* Header */}

          <div className="admin-donations-header">

            <div>

              <h1 className="admin-donations-title">
                Platform Food Donations
              </h1>

              <p className="admin-donations-description">
                Track food donations, assigned NGOs,
                volunteer dispatches, and delivery status.
              </p>

            </div>

            <span className="admin-donations-count">

              {donations.length} Active Donations Recorded

            </span>

          </div>

          {/* Search & Filter */}

          <Card className="admin-donations-filter-card">

            <div className="admin-donations-filter">

              <div className="admin-donations-search">

                <Search className="admin-donations-search-icon" />

                <input
                  type="text"
                  placeholder="Search food title, donor, NGO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="admin-donations-search-input"
                />

              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="admin-donations-select"
              >
                <option value="All">All Statuses</option>
                <option value="completed">Delivered</option>
                <option value="in_transit">In Transit</option>
                <option value="pending">Pending Dispatch</option>
              </select>

            </div>

          </Card>

          {/* Table */}

          <Card className="admin-donations-table-card">

            <div className="admin-donations-table-wrapper">

              <table className="admin-donations-table">

                <thead>

                  <tr className="admin-donations-table-head">

                    <th>Donation ID &amp; Title</th>

                    <th>Donor / Pickup</th>

                    <th>Assigned NGO</th>

                    <th>Assigned Volunteer</th>

                    <th>Date</th>

                    <th>Status</th>

                    <th className="admin-donations-action-header">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody className="admin-donations-table-body">
                                    {filtered.map((d) => (

                    <tr
                      key={d.id}
                      className="admin-donations-table-row"
                    >

                      <td className="admin-donations-cell">

                        <div className="admin-donations-food-title">

                          {d.title}

                        </div>

                        <span className="admin-donations-food-meta">

                          {d.id} • {d.weight}

                        </span>

                      </td>

                      <td className="admin-donations-cell">

                        <div className="admin-donations-donor">

                          {d.donor}

                        </div>

                        <div className="admin-donations-location">

                          {d.pickupLocation}

                        </div>

                      </td>

                      <td className="admin-donations-cell admin-donations-ngo">

                        {d.assignedNgo}

                      </td>

                      <td className="admin-donations-cell admin-donations-volunteer">

                        {d.assignedVolunteer}

                      </td>

                      <td className="admin-donations-cell">

                        {d.date}

                      </td>

                      <td className="admin-donations-cell">

                        <span
                          className={`
                            admin-donations-status
                            ${
                              d.statusLevel === "completed"
                                ? "admin-donations-status-completed"
                                : d.statusLevel === "in_transit"
                                ? "admin-donations-status-transit"
                                : "admin-donations-status-pending"
                            }
                          `}
                        >

                          {d.status}

                        </span>

                      </td>

                      <td className="admin-donations-action-cell">

                        <Link
                          to={`/donations/${d.id}`}
                          className="admin-donations-action-button"
                        >

                          <span>

                            Timeline

                          </span>

                          <ChevronRight className="admin-donations-action-icon" />

                        </Link>

                      </td>

                    </tr>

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

export default AdminDonationsPage;