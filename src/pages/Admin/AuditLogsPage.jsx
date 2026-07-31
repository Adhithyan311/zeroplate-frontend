import React, { useState } from "react";
import { ShieldCheck, Search } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";

import "./AuditLogsPage.css";

const defaultAuditLogs = [
  {
    id: "LOG-901",
    timestamp: "26 Jul, 2026 • 22:45:10",
    adminUser: "System Administrator (Adhithyan)",
    action: "Approved NGO Verification",
    target: "Kerala Food Bank (REG-KL-8821)",
    ipAddress: "192.168.1.102",
    status: "Success",
    statusLevel: "success",
  },
  {
    id: "LOG-902",
    timestamp: "26 Jul, 2026 • 21:12:05",
    adminUser: "System Administrator (Adhithyan)",
    action: "Suspended User Account",
    target: "Ramesh P. (USR-105)",
    ipAddress: "192.168.1.102",
    status: "Action Executed",
    statusLevel: "warning",
  },
  {
    id: "LOG-903",
    timestamp: "26 Jul, 2026 • 19:30:00",
    adminUser: "System Auto Dispatch",
    action: "Triggered Emergency Alert Feed",
    target: "180 Cooked Buffet Meals (DON-201)",
    ipAddress: "127.0.0.1",
    status: "Success",
    statusLevel: "success",
  },
  {
    id: "LOG-904",
    timestamp: "25 Jul, 2026 • 16:20:45",
    adminUser: "Security Engine",
    action: "Failed Login Attempt Flagged",
    target: "Admin Login Endpoint",
    ipAddress: "45.12.89.14",
    status: "Flagged & Blocked",
    statusLevel: "danger",
  },
];

function AuditLogsPage({
  auditLogsData = defaultAuditLogs,
}) {
  const [logs] = useState(auditLogsData);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = logs.filter((l) => {
    return (
      l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.adminUser.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="audit-logs-page">

          {/* Header */}

          <div className="audit-logs-header">

            <div>

              <h1 className="audit-logs-title">

                <ShieldCheck className="audit-logs-title-icon" />

                <span>

                  Platform Audit Logs

                </span>

              </h1>

              <p className="audit-logs-description">

                Trace all administrator actions,
                user status changes, and system
                configuration updates.

              </p>

            </div>

            <span className="audit-logs-badge">

              Immutable System Trace Log

            </span>

          </div>

          {/* Search */}

          <Card className="audit-logs-search-card">

            <div className="audit-logs-search">

              <Search className="audit-logs-search-icon" />

              <input
                type="text"
                placeholder="Search action, user, target, IP..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="audit-logs-search-input"
              />

            </div>

          </Card>

          {/* Table */}

          <Card className="audit-logs-table-card">

            <div className="audit-logs-table-wrapper">

              <table className="audit-logs-table">

                <thead>

                  <tr className="audit-logs-table-head">

                    <th>Timestamp</th>

                    <th>Executor / Admin</th>

                    <th>Action Executed</th>

                    <th>Target Resource</th>

                    <th>IP Address</th>

                    <th className="audit-logs-status-header">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody className="audit-logs-table-body">
                                    {filtered.map((log) => (

                    <tr
                      key={log.id}
                      className="audit-logs-table-row"
                    >

                      <td className="audit-logs-cell audit-logs-timestamp">
                        {log.timestamp}
                      </td>

                      <td className="audit-logs-cell audit-logs-admin">
                        {log.adminUser}
                      </td>

                      <td className="audit-logs-cell audit-logs-action">
                        {log.action}
                      </td>

                      <td className="audit-logs-cell audit-logs-target">
                        {log.target}
                      </td>

                      <td className="audit-logs-cell audit-logs-ip">
                        {log.ipAddress}
                      </td>

                      <td className="audit-logs-cell audit-logs-status-cell">

                        <span
                          className={`
                            audit-logs-status
                            ${
                              log.statusLevel === "success"
                                ? "audit-logs-status-success"
                                : log.statusLevel === "warning"
                                ? "audit-logs-status-warning"
                                : "audit-logs-status-danger"
                            }
                          `}
                        >
                          {log.status}
                        </span>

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

export default AuditLogsPage;