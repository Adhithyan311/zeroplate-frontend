import React, { useState } from "react";

import {
  Mail,
  MapPin,
  Edit3,
  Heart,
  Leaf,
  Utensils,
  Building2,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";

import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import StatisticCard from "../../components/common/StatisticCard";

import "./ProfilePage.css";

function ProfilePage({

  user = {
    name: "Adhithyan",
    role: "Community Donor",
    email: "adhithyan@zeroplate.ai",
    phone: "+91 98765 43210",
    location: "Kochi, Kerala, India",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    bio:
      "Passionate community member listing surplus food from events to feed families and eliminate local food waste across Kochi.",
  },

  stats = {
    donations: 48,
    foodKg: 856.5,
    lives: 320,
    ngos: 18,
  },

  role = "donor",

}) {

  const [activeTab, setActiveTab] = useState("overview");

  return (

    <DashboardLayout
      role={role}
      roleTag={`${role.charAt(0).toUpperCase() + role.slice(1)} Portal`}
    >

      <DashboardContainer
        maxWidth="max-w-5xl"
      >

        <div className="profile-page">

          {/* ========================================== */}
          {/* Hero Banner */}
          {/* ========================================== */}

          <Card
            padding="lg"
            className="profile-hero"
          >

            <div className="profile-hero-content">

              <div className="profile-user">

                <img
                  src={user.avatar}
                  alt={user.name}
                  className="profile-avatar"
                />

                <div className="profile-info">

                  <div className="profile-name-row">

                    <h1 className="profile-name">

                      {user.name}

                    </h1>

                    <Badge
                      variant="emerald"
                      size="sm"
                      className="profile-role-badge"
                    >

                      ⭐ {user.role}

                    </Badge>

                  </div>

                  <div className="profile-meta">

                    <span className="profile-meta-item">

                      <MapPin className="profile-meta-icon" />

                      {user.location}

                    </span>

                    <span className="profile-meta-item">

                      <Mail className="profile-meta-icon" />

                      {user.email}

                    </span>

                  </div>

                </div>

              </div>

              <Button
                variant="outline"
                size="md"
                icon={Edit3}
                onClick={() => (window.location.href = "/settings")}
                className="edit-profile-button"
              >

                Edit Profile

              </Button>

            </div>

          </Card>

          {/* ========================================== */}
          {/* Statistics */}
          {/* ========================================== */}

          <section className="profile-stats-grid">

            <StatisticCard
              title="TOTAL DONATIONS"
              value={stats.donations}
              icon={Utensils}
              iconBg="bg-emerald-50 text-emerald-600"
            />

            <StatisticCard
              title="FOOD SAVED"
              value={`${stats.foodKg} kg`}
              icon={Leaf}
              iconBg="bg-emerald-50 text-emerald-600"
            />

            <StatisticCard
              title="LIVES IMPACTED"
              value={stats.lives}
              icon={Heart}
              iconBg="bg-rose-50 text-rose-600"
            />

            <StatisticCard
              title="NGOS SUPPORTED"
              value={stats.ngos}
              icon={Building2}
              iconBg="bg-sky-50 text-sky-600"
            />

          </section>

          {/* ========================================== */}
          {/* Profile Details */}
          {/* ========================================== */}

          <Card
            padding="md"
            className="profile-content-card"
          >

            <div className="profile-tabs">

              {[
                "overview",
                "achievements",
                "impact",
              ].map((tab) => (

                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`profile-tab ${
                    activeTab === tab
                      ? "profile-tab-active"
                      : ""
                  }`}
                >

                  {tab}

                  {activeTab === tab && (

                    <span className="profile-tab-indicator" />

                  )}

                </button>

              ))}

            </div>

            <div className="profile-content">
                            {/* ========================================== */}
              {/* About */}
              {/* ========================================== */}

              <section className="profile-section">

                <h4 className="profile-section-title">

                  About Me

                </h4>

                <p className="profile-bio">

                  {user.bio}

                </p>

              </section>

              {/* ========================================== */}
              {/* Achievements */}
              {/* ========================================== */}

              <section className="profile-section">

                <h4 className="profile-section-title">

                  Earned Badges Trophy Case

                </h4>

                <div className="badge-grid">

                  {[
                    {
                      title: "Food Hero",
                      icon: "🥇",
                      desc: "First 25 food donations",
                    },
                    {
                      title: "Eco Warrior",
                      icon: "🌱",
                      desc: "Saved 500+ kg food waste",
                    },
                    {
                      title: "Community Star",
                      icon: "⭐",
                      desc: "Top donor in Kochi",
                    },
                    {
                      title: "Rescue Champion",
                      icon: "🏆",
                      desc: "100% verified pickup rate",
                    },
                  ].map((badge, index) => (

                    <div
                      key={index}
                      className="badge-card"
                    >

                      <span className="badge-icon">

                        {badge.icon}

                      </span>

                      <h5 className="badge-title">

                        {badge.title}

                      </h5>

                      <p className="badge-description">

                        {badge.desc}

                      </p>

                    </div>

                  ))}

                </div>

              </section>

            </div>

          </Card>
                  </div>

      </DashboardContainer>

    </DashboardLayout>

  );

}

export default ProfilePage;