import React from "react";
import { Activity, ShieldCheck, CheckCircle2, RefreshCw } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./SystemHealthPage.css";

const defaultSystemMetrics = [
  {
    name: "FastAPI Production Server",
    status: "Operational",
    ping: "24 ms",
    load: "12%",
    uptime: "99.99%",
    color: "emerald",
  },
  {
    name: "PostgreSQL Primary DB",
    status: "Healthy",
    ping: "14 ms",
    load: "18%",
    uptime: "99.99%",
    color: "emerald",
  },
  {
    name: "Redis Message Queue",
    status: "Optimal",
    ping: "4 ms",
    load: "5%",
    uptime: "100%",
    color: "emerald",
  },
  {
    name: "AI Dispatch Prediction Engine",
    status: "Online",
    ping: "42 ms",
    load: "28%",
    uptime: "99.95%",
    color: "emerald",
  },
  {
    name: "Google Cloud / S3 Asset Storage",
    status: "Operational",
    ping: "38 ms",
    load: "15%",
    uptime: "99.99%",
    color: "emerald",
  },
];

function SystemHealthPage({
  metrics = defaultSystemMetrics,
}) {
  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="system-health-page">

          {/* Header */}

          <div className="system-health-header">

            <div>

              <h1 className="system-health-title">

                <Activity className="system-health-title-icon" />

                <span>
                  System Health &amp; Infrastructure
                </span>

              </h1>

              <p className="system-health-description">

                Real-time server uptime,
                API response times,
                database loads,
                and message queue status.

              </p>

            </div>

            <Button
              variant="outline"
              size="sm"
              icon={RefreshCw}
              className="system-health-refresh-button"
            >

              Refresh Diagnostics

            </Button>

          </div>

          {/* Overview Banner */}

          <div className="system-health-banner">

            <div className="system-health-banner-content">

              <div className="system-health-banner-icon">

                <ShieldCheck className="system-health-banner-shield" />

              </div>

              <div>

                <h3 className="system-health-banner-title">
                  All Core Systems Operational
                </h3>

                <p className="system-health-banner-description">

                  Platform infrastructure running at peak
                  performance. Global Uptime: 99.99%.

                </p>

              </div>

            </div>

            <span className="system-health-banner-latency">

              Avg Latency: 24 ms

            </span>

          </div>

          {/* Infrastructure Table */}

          <Card className="system-health-table-card">

            <div className="system-health-table-wrapper">

              <table className="system-health-table">

                <thead>

                  <tr className="system-health-table-head">

                    <th>Service Component</th>

                    <th>Status</th>

                    <th>Latency</th>

                    <th>Current Load</th>

                    <th className="system-health-uptime-header">
                      Uptime Rate
                    </th>

                  </tr>

                </thead>

                <tbody className="system-health-table-body">
                                    {metrics.map((m, idx) => (

                    <tr
                      key={idx}
                      className="system-health-table-row"
                    >

                      <td className="system-health-cell system-health-service">
                        {m.name}
                      </td>

                      <td className="system-health-cell">

                        <span className="system-health-status">

                          <CheckCircle2 className="system-health-status-icon" />

                          {m.status}

                        </span>

                      </td>

                      <td className="system-health-cell system-health-latency">
                        {m.ping}
                      </td>

                      <td className="system-health-cell system-health-load">
                        {m.load}
                      </td>

                      <td className="system-health-cell system-health-uptime">
                        {m.uptime}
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

export default SystemHealthPage;