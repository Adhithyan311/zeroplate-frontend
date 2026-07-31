import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Calendar,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./ReportsPage.css";

const defaultReportsList = [
  {
    id: "REP-101",
    title: "July 2026 Monthly Impact & Rescue Report",
    subtitle: "18,450 kg food saved across 1,250 rescue missions.",
    date: "26 Jul, 2026",
    format: "PDF / CSV",
    size: "4.2 MB",
    type: "Monthly Impact",
  },
  {
    id: "REP-102",
    title: "NGO Verification & Compliance Audit",
    subtitle: "42 Verified partner NGOs and safety license status.",
    date: "20 Jul, 2026",
    format: "PDF",
    size: "2.8 MB",
    type: "Compliance",
  },
  {
    id: "REP-103",
    title: "Volunteer Hours & Safety Dispatch Audit",
    subtitle: "1,250 hours recorded by 86 active rescuers.",
    date: "15 Jul, 2026",
    format: "CSV / Excel",
    size: "1.9 MB",
    type: "Volunteer Audit",
  },
  {
    id: "REP-104",
    title: "Q2 2026 Corporate Food Waste Prevention Summary",
    subtitle:
      "52 corporate donors participated across Kochi & Trivandrum.",
    date: "01 Jul, 2026",
    format: "PDF",
    size: "5.1 MB",
    type: "Quarterly Summary",
  },
];

function ReportsPage({
  reportsData = defaultReportsList,
}) {
  const [reports] = useState(reportsData);
  const [format, setFormat] = useState("PDF");

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="reports-page">

          {/* Header */}

          <div className="reports-header">

            <div>

              <h1 className="reports-title">
                System Reports &amp; Export
              </h1>

              <p className="reports-description">
                Generate, filter, and export monthly
                platform audit and food rescue
                summary reports.
              </p>

            </div>

            <Button
              variant="primary"
              size="md"
              icon={Download}
              className="reports-generate-button"
            >
              Generate Custom Report
            </Button>

          </div>

          {/* Filters */}

          <Card className="reports-filter-card">

            <div className="reports-filter">

              <div className="reports-date-group">

                <div className="reports-date-label">

                  <Calendar className="reports-date-icon" />

                  <span>Date Range:</span>

                </div>

                <input
                  type="date"
                  defaultValue="2026-07-01"
                  className="reports-date-input"
                />

                <span className="reports-date-separator">
                  to
                </span>

                <input
                  type="date"
                  defaultValue="2026-07-31"
                  className="reports-date-input"
                />

              </div>

              <div className="reports-format">

                <select
                  value={format}
                  onChange={(e) =>
                    setFormat(e.target.value)
                  }
                  className="reports-format-select"
                >
                  <option value="PDF">
                    Format: PDF Document
                  </option>

                  <option value="CSV">
                    Format: CSV Spreadsheet
                  </option>

                  <option value="Excel">
                    Format: Excel Workbook
                  </option>

                </select>

              </div>

            </div>

          </Card>

          {/* Reports List */}

          <div className="reports-list">
                        {reports.map((rep) => (

              <motion.div
                key={rep.id}
                whileHover={{
                  x: 2,
                }}
                className="reports-card"
              >

                <div className="reports-card-info">

                  <div className="reports-card-icon">

                    <FileText className="reports-file-icon" />

                  </div>

                  <div className="reports-card-content">

                    <div className="reports-card-meta">

                      <span className="reports-type">
                        {rep.type}
                      </span>

                      <span className="reports-date">
                        {rep.date}
                      </span>

                    </div>

                    <h3 className="reports-card-title">
                      {rep.title}
                    </h3>

                    <p className="reports-card-subtitle">

                      {rep.subtitle}

                      {" • Format: "}

                      <span className="reports-format-text">
                        {rep.format}
                      </span>

                      {" ("}

                      {rep.size}

                      {")"}

                    </p>

                  </div>

                </div>

                <Button
                  variant="outline"
                  size="sm"
                  icon={Download}
                  className="reports-download-button"
                >

                  Download Report

                </Button>

              </motion.div>

            ))}

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>
  );
}

export default ReportsPage;