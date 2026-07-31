import React, { useState } from "react";
import { Search, ShieldCheck } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";

import "./UsersPage.css";

const defaultUsersList = [
  {
    id: "USR-101",
    name: "Arjun Kumar",
    email: "arjun.kumar@email.com",
    phone: "+91 98765 43210",
    role: "Volunteer",
    roleLevel: "volunteer",
    verified: true,
    status: "Active",
    statusLevel: "active",
    joinedDate: "12 May, 2025",
  },
  {
    id: "USR-102",
    name: "Kerala Food Bank",
    email: "info@keralafoodbank.org",
    phone: "+91 98470 11111",
    role: "NGO",
    roleLevel: "ngo",
    verified: true,
    status: "Active",
    statusLevel: "active",
    joinedDate: "05 Apr, 2025",
  },
  {
    id: "USR-103",
    name: "Grand Palace Hotel",
    email: "events@grandpalace.com",
    phone: "+91 98470 22222",
    role: "Donor",
    roleLevel: "donor",
    verified: true,
    status: "Active",
    statusLevel: "active",
    joinedDate: "18 Jun, 2025",
  },
  {
    id: "USR-104",
    name: "Hope Welfare Trust",
    email: "contact@hopewelfare.org",
    phone: "+91 98470 33333",
    role: "NGO",
    roleLevel: "ngo",
    verified: false,
    status: "Pending Approval",
    statusLevel: "pending",
    joinedDate: "24 Jul, 2026",
  },
  {
    id: "USR-105",
    name: "Ramesh P.",
    email: "ramesh.p@email.com",
    phone: "+91 98470 44444",
    role: "Volunteer",
    roleLevel: "volunteer",
    verified: true,
    status: "Suspended",
    statusLevel: "suspended",
    joinedDate: "02 Feb, 2025",
  },
];

function UsersPage({
  usersData = defaultUsersList,
}) {
  const [users, setUsers] = useState(usersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus =
            u.status === "Active"
              ? "Suspended"
              : "Active";

          return {
            ...u,
            status: nextStatus,
            statusLevel:
              nextStatus === "Active"
                ? "active"
                : "suspended",
          };
        }

        return u;
      })
    );
  };

  const filtered = users.filter((u) => {
    const matchesSearch =
      u.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      u.email
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="users-page">

          {/* Header */}

          <div className="users-header">

            <div>

              <h1 className="users-title">
                User Management
              </h1>

              <p className="users-description">
                Manage platform accounts,
                role verification,
                and access controls.
              </p>

            </div>

            <span className="users-count-badge">
              {users.length} Total Users Registered
            </span>

          </div>

          {/* Search & Filter */}

          <Card className="users-filter-card">

            <div className="users-filter-bar">

              <div className="users-search">

                <Search className="users-search-icon" />

                <input
                  type="text"
                  placeholder="Search name, email..."
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  className="users-search-input"
                />

              </div>

              <select
                value={roleFilter}
                onChange={(e) =>
                  setRoleFilter(e.target.value)
                }
                className="users-role-filter"
              >

                <option value="All">
                  All Roles
                </option>

                <option value="Donor">
                  Donor
                </option>

                <option value="Volunteer">
                  Volunteer
                </option>

                <option value="NGO">
                  NGO
                </option>

              </select>

            </div>

          </Card>

          {/* User Table */}

          <Card className="users-table-card">

            <div className="users-table-wrapper">

              <table className="users-table">

                <thead>

                  <tr className="users-table-head">

                    <th>User / Name</th>

                    <th>Email &amp; Phone</th>

                    <th>Role</th>

                    <th>Verification</th>

                    <th>Status</th>

                    <th className="users-actions-header">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="users-table-body">
                                    {filtered.map((u) => (

                    <tr
                      key={u.id}
                      className="users-table-row"
                    >

                      <td className="users-cell">

                        <div className="users-name">
                          {u.name}
                        </div>

                        <span className="users-joined-date">
                          Joined: {u.joinedDate}
                        </span>

                      </td>

                      <td className="users-cell">

                        <div className="users-email">
                          {u.email}
                        </div>

                        <div className="users-phone">
                          {u.phone}
                        </div>

                      </td>

                      <td className="users-cell">

                        <span className="users-role-badge">
                          {u.role}
                        </span>

                      </td>

                      <td className="users-cell">

                        {u.verified ? (

                          <span className="users-verified">

                            <ShieldCheck className="users-verified-icon" />

                            Verified

                          </span>

                        ) : (

                          <span className="users-pending">
                            Pending Check
                          </span>

                        )}

                      </td>

                      <td className="users-cell">

                        <span
                          className={`users-status users-status-${u.statusLevel}`}
                        >
                          {u.status}
                        </span>

                      </td>

                      <td className="users-cell users-actions">

                        <button
                          onClick={() => toggleStatus(u.id)}
                          className={`users-action-button ${
                            u.status === "Active"
                              ? "users-suspend-button"
                              : "users-activate-button"
                          }`}
                        >

                          {u.status === "Active"
                            ? "Suspend"
                            : "Activate"}

                        </button>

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

export default UsersPage;