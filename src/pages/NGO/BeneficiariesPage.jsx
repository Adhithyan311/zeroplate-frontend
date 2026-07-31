import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

import {
  Building2,
  Users,
  Search,
  Plus,
  MapPin,
  Phone,
  CheckCircle2,
  Heart,
  Utensils,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";

import "./BeneficiariesPage.css";

const defaultBeneficiaries = [
  {
    id: "BEN-101",
    name: "Anand Haven Orphanage",
    type: "Orphanage Shelter",
    capacity: "80 Children",
    contactPerson: "Sister Maria",
    phone: "+91 98470 12345",
    location: "Edappally, Kochi",
    dailyRequirement: "80 Meals / Day",
    priority: "High Need",
    priorityLevel: "high",
    status: "Verified",
    totalMealsReceived: 2450,
  },
  {
    id: "BEN-102",
    name: "Community Destitute Center",
    type: "Rehabilitation Shelter",
    capacity: "120 Adults",
    contactPerson: "Rajesh V.",
    phone: "+91 98471 23456",
    location: "Kadavanthra, Kochi",
    dailyRequirement: "120 Meals / Day",
    priority: "High Need",
    priorityLevel: "high",
    status: "Verified",
    totalMealsReceived: 4120,
  },
  {
    id: "BEN-103",
    name: "St. Joseph Senior Care",
    type: "Elder Care Home",
    capacity: "45 Residents",
    contactPerson: "Father Thomas",
    phone: "+91 98472 34567",
    location: "Vyttila, Kochi",
    dailyRequirement: "45 Meals / Day",
    priority: "Regular Need",
    priorityLevel: "medium",
    status: "Verified",
    totalMealsReceived: 1890,
  },
  {
    id: "BEN-104",
    name: "Hope Children Home",
    type: "Child Welfare Trust",
    capacity: "60 Children",
    contactPerson: "Lakshmi R.",
    phone: "+91 98473 45678",
    location: "Kaloor, Kochi",
    dailyRequirement: "60 Meals / Day",
    priority: "Regular Need",
    priorityLevel: "medium",
    status: "Verified",
    totalMealsReceived: 2100,
  },
];

function BeneficiariesPage({
  beneficiariesData = defaultBeneficiaries,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase();

    return beneficiariesData.filter((item) => {
      return (
        item.name.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query)
      );
    });
  }, [beneficiariesData, searchQuery]);

  return (
    <DashboardLayout role="ngo" roleTag="NGO Portal">
      <DashboardContainer maxWidth="max-w-7xl">

        <div className="beneficiary-page">

          {/* ================= HEADER ================= */}

          <section className="beneficiary-header">

            <div className="beneficiary-header-left">

              <div className="beneficiary-header-icon">

                <Building2 size={28} />

              </div>

              <div>

                <h1>

                  Beneficiaries

                </h1>

                <p>

                  Manage shelters, orphanages and rehabilitation
                  centres receiving rescued food through
                  ZeroPlate AI.

                </p>

              </div>

            </div>

            <Button
              variant="primary"
              size="md"
              icon={Plus}
              className="beneficiary-add-btn"
            >
              Register Beneficiary
            </Button>

          </section>

          {/* ================= SEARCH ================= */}

          <Card className="beneficiary-search-card">

            <div className="beneficiary-search-wrapper">

              <div className="beneficiary-search-box">

                <Search
                  className="beneficiary-search-icon"
                  size={18}
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  placeholder="Search by beneficiary, location or type..."
                />

              </div>

              <div className="beneficiary-count">

                <strong>{filtered.length}</strong>

                Registered Beneficiaries

              </div>

            </div>

          </Card>

          {/* ================= GRID ================= */}

          <div className="beneficiary-grid">
            {filtered.map((beneficiary, index) => (

<motion.div
    key={beneficiary.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
        duration: .25,
        delay: index * .05
    }}
    whileHover={{
        y: -6
    }}
>

<Card className="beneficiary-card">

<div className="beneficiary-card-body">

{/* ================= TOP ================= */}

<div className="beneficiary-top">

<div>

<div
className={`beneficiary-priority
${
beneficiary.priorityLevel==="high"
? "priority-high"
: "priority-medium"
}`}
>

<Heart size={14}/>

<span>

{beneficiary.priority}

</span>

</div>

<h2>

{beneficiary.name}

</h2>

<div className="beneficiary-type">

<Building2 size={15}/>

<span>

{beneficiary.type}

</span>

</div>

</div>

<div className="beneficiary-status">

<CheckCircle2 size={15}/>

Verified

</div>

</div>

{/* ================= LOCATION ================= */}

<div className="beneficiary-location">

<div className="location-left">

<MapPin size={16}/>

<span>

{beneficiary.location}

</span>

</div>

<div className="daily-food">

<Utensils size={14}/>

<span>

{beneficiary.dailyRequirement}

</span>

</div>

</div>

{/* ================= METRICS ================= */}

<div className="beneficiary-metrics">

<div className="metric-card">

<div className="metric-icon">

<Utensils size={18}/>

</div>

<div>

<p>

Meals Received

</p>

<h3>

{beneficiary.totalMealsReceived}

</h3>

</div>

</div>

<div className="metric-card">

<div className="metric-icon users">

<Users size={18}/>

</div>

<div>

<p>

Capacity

</p>

<h3>

{beneficiary.capacity}

</h3>

</div>

</div>

</div>

{/* ================= CONTACT ================= */}

<div className="beneficiary-contact">

<div className="contact-row">

<span>

Contact Person

</span>

<strong>

{beneficiary.contactPerson}

</strong>

</div>

<div className="contact-row">

<div className="phone-box">

<Phone size={15}/>

<span>

{beneficiary.phone}

</span>

</div>

</div>

</div>

<div className="beneficiary-divider"/>

<div className="beneficiary-footer">

<Button
variant="primary"
size="sm"
icon={Utensils}
className="beneficiary-request-btn"
>

Fulfill Food Request

</Button>

</div>

</div>

</Card>

</motion.div>

))}
        </div>

        {/* ================= EMPTY STATE ================= */}

        {filtered.length === 0 && (
          <Card className="beneficiary-empty">
            <Search
              size={42}
              className="beneficiary-empty-icon"
            />

            <h2>No Beneficiaries Found</h2>

            <p>
              We couldn't find any registered beneficiaries
              matching your search.
            </p>
          </Card>
        )}

      </div>

    </DashboardContainer>

  </DashboardLayout>
  );
}

export default BeneficiariesPage;