import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Search,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./NgosPage.css";

const defaultNgosList = [
  {
    id: "NGO-101",
    name: "Kerala Food Bank",
    regCode: "REG-KL-8821",
    contactPerson: "Sneha (Manager)",
    phone: "+91 98470 11111",
    location: "Kochi, Kerala",
    capacity: "1,200 Meals / Day",
    status: "Verified",
    statusLevel: "verified",
    documents: [
      "FCRA Cert",
      "Registration License",
      "Tax Exemption",
    ],
  },
  {
    id: "NGO-102",
    name: "Hope Welfare Trust",
    regCode: "REG-KL-9902",
    contactPerson: "Dr. K. Nair",
    phone: "+91 98470 22222",
    location: "Trivandrum, Kerala",
    capacity: "800 Meals / Day",
    status: "Pending Approval",
    statusLevel: "pending",
    documents: [
      "NGO Registration",
      "FCRA Audit",
    ],
  },
  {
    id: "NGO-103",
    name: "Care & Share Foundation",
    regCode: "REG-KL-7714",
    contactPerson: "Mathew V.",
    phone: "+91 98470 33333",
    location: "Kozhikode, Kerala",
    capacity: "600 Meals / Day",
    status: "Verified",
    statusLevel: "verified",
    documents: [
      "Registration License",
    ],
  },
];

function NgosPage({
  ngosData = defaultNgosList,
}) {
  const [ngos, setNgos] = useState(ngosData);
  const [searchQuery, setSearchQuery] = useState("");

  const handleApprove = (id) => {
    setNgos((prev) =>
      prev.map((ngo) =>
        ngo.id === id
          ? {
              ...ngo,
              status: "Verified",
              statusLevel: "verified",
            }
          : ngo
      )
    );
  };

  const filtered = ngos.filter((n) => {
    return (
      n.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <DashboardLayout role="admin" roleTag="Admin Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="ngos-page">

          {/* Header */}

          <div className="ngos-header">

            <div>

              <h1 className="ngos-title">
                NGO Verification &amp; Partners
              </h1>

              <p className="ngos-description">
                Review NGO registration credentials,
                verify partner licenses, and grant
                platform access.
              </p>

            </div>

            <span className="ngos-badge">

              {
                ngos.filter(
                  (n) => n.statusLevel === "verified"
                ).length
              }{" "}
              Verified NGOs

            </span>

          </div>

          {/* Search */}

          <Card className="ngos-search-card">

            <div className="ngos-search">

              <Search className="ngos-search-icon" />

              <input
                type="text"
                placeholder="Search NGO name, location..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="ngos-search-input"
              />

            </div>

          </Card>

          {/* NGO Grid */}

          <div className="ngos-grid">
                        {filtered.map((ngo) => (

              <motion.div
                key={ngo.id}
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
                className="ngos-card"
              >

                <div className="ngos-card-content">

                  <div className="ngos-card-header">

                    <span
                      className={`
                        ngos-status
                        ${
                          ngo.statusLevel === "verified"
                            ? "ngos-status-verified"
                            : "ngos-status-pending"
                        }
                      `}
                    >
                      {ngo.status}
                    </span>

                    <span className="ngos-reg-code">
                      {ngo.regCode}
                    </span>

                  </div>

                  <div>

                    <h3 className="ngos-name">

                      <Building2 className="ngos-name-icon" />

                      <span>{ngo.name}</span>

                    </h3>

                    <p className="ngos-contact">

                      Contact:&nbsp;

                      <span className="ngos-contact-person">
                        {ngo.contactPerson}
                      </span>

                      {" "}
                      ({ngo.phone})

                    </p>

                  </div>

                  <div className="ngos-info">

                    <div className="ngos-info-header">

                      <span>
                        Location: {ngo.location}
                      </span>

                      <span className="ngos-capacity">
                        {ngo.capacity}
                      </span>

                    </div>

                    <div className="ngos-documents">

                      {ngo.documents.map((doc, idx) => (

                        <span
                          key={idx}
                          className="ngos-document"
                        >
                          📄 {doc}
                        </span>

                      ))}

                    </div>

                  </div>

                </div>

                <div className="ngos-card-footer">

                  {ngo.statusLevel === "pending" ? (

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleApprove(ngo.id)}
                      icon={CheckCircle2}
                      className="ngos-approve-button"
                    >

                      Approve NGO

                    </Button>

                  ) : (

                    <span className="ngos-verified">

                      <ShieldCheck className="ngos-verified-icon" />

                      Verified Partner

                    </span>

                  )}

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </DashboardContainer>

    </DashboardLayout>
  );
}

export default NgosPage;