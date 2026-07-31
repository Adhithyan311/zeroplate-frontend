import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Truck,
  Building2,
  Phone,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";

import Badge from "../common/Badge";

import "./DonationTracker.css";

const defaultTimeline = [
  {
    step: 1,
    title: "Donation Created",
    desc: "Food item listed by Adhithyan",
    time: "09 Jun, 05:45 PM",
    status: "completed",
  },
  {
    step: 2,
    title: "NGO Partner Accepted",
    desc: "Accepted by Kerala Food Bank",
    time: "09 Jun, 06:00 PM",
    status: "completed",
  },
  {
    step: 3,
    title: "Volunteer Assigned",
    desc: "Assigned to Ramesh Kumar (Volunteer)",
    time: "09 Jun, 06:15 PM",
    status: "active",
  },
  {
    step: 4,
    title: "Pickup & Quality Check",
    desc: "Volunteer en route to pickup location",
    time: "Estimated 06:40 PM",
    status: "pending",
  },
  {
    step: 5,
    title: "Delivered & Distributed",
    desc: "Distributed to beneficiary families",
    time: "Pending",
    status: "pending",
  },
];

function DonationTracker({
  timeline = defaultTimeline,
  donation = {
    id: "DON-84920",
    title: "Veg Meals",
    quantity: "2.5 kg • 15 Portions",
    ngo: "Kerala Food Bank",
    volunteer: "Ramesh Kumar",
    volunteerPhone: "+91 98765 43210",
    eta: "12 mins",
    status: "In Transit",
  },
}) {
  return (
    <div className="donation-tracker">

      {/* ================= Hero Card ================= */}

      <Card
        variant="hero"
        padding="lg"
        className="donation-tracker-hero"
      >

        <div className="donation-tracker-hero-bg" />

        <div className="donation-tracker-hero-content">

          {/* Left */}

          <div className="donation-tracker-info">

            <div className="donation-tracker-header">

              <Badge variant="emerald" dot>
                {donation.status}
              </Badge>

              <span className="donation-tracker-id">

                #{donation.id}

              </span>

            </div>

            <h2 className="donation-tracker-title">

              {donation.title}

            </h2>

            <p className="donation-tracker-quantity">

              {donation.quantity}

            </p>

            <div className="donation-tracker-ngo">

              <Building2 className="donation-tracker-ngo-icon" />

              <span>

                Assigned NGO

              </span>

              <span className="donation-tracker-ngo-name">

                {donation.ngo}

              </span>

            </div>

          </div>

          {/* Volunteer */}

          <div className="donation-tracker-volunteer">

            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
              alt={donation.volunteer}
              className="donation-tracker-avatar"
            />

            <div>

              <span className="donation-tracker-eta">

                Arriving in {donation.eta}

              </span>

              <h4 className="donation-tracker-volunteer-name">

                {donation.volunteer}

              </h4>

              <p className="donation-tracker-role">

                Verified Volunteer

              </p>

            </div>

            <a
              href={`tel:${donation.volunteerPhone}`}
              className="donation-tracker-call-button"
            >

              <Phone className="donation-tracker-call-icon" />

            </a>

          </div>

        </div>

      </Card>

      {/* ================= Timeline ================= */}

      <Card
        padding="lg"
        className="donation-tracker-card"
      >

        <CardHeader
          action={
            <Badge variant="info">

              Live Tracking

            </Badge>
          }
        >

          <CardTitle className="donation-tracker-card-title">

            <Truck className="donation-tracker-card-icon" />

            Donation Journey

          </CardTitle>

        </CardHeader>

        <CardContent className="donation-tracker-card-content">

          <div className="donation-tracker-timeline">

            <div className="donation-tracker-line" />

            <div className="donation-tracker-items">
                            {timeline.map((item) => {
                const completed = item.status === "completed";
                const active = item.status === "active";

                return (
                  <motion.div
                    key={item.step}
                    initial={{
                      opacity: 0,
                      x: -15,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.35,
                      delay: item.step * 0.08,
                    }}
                    className="donation-tracker-item"
                  >

                    {/* Timeline Dot */}

                    <div
                      className={`
                        donation-tracker-dot
                        ${
                          completed
                            ? "donation-tracker-dot-completed"
                            : active
                            ? "donation-tracker-dot-active"
                            : "donation-tracker-dot-pending"
                        }
                      `}
                    >

                      {completed ? (

                        <CheckCircle2 className="donation-tracker-dot-icon" />

                      ) : (

                        item.step

                      )}

                    </div>

                    {/* Content */}

                    <div className="donation-tracker-item-content">

                      <div className="donation-tracker-item-header">

                        <div>

                          <h3
                            className={`
                              donation-tracker-step-title
                              ${
                                completed || active
                                  ? "donation-tracker-step-active"
                                  : "donation-tracker-step-pending"
                              }
                            `}
                          >

                            {item.title}

                          </h3>

                          <p className="donation-tracker-step-description">

                            {item.desc}

                          </p>

                        </div>

                        <span
                          className={`
                            donation-tracker-time
                            ${
                              active
                                ? "donation-tracker-time-active"
                                : completed
                                ? "donation-tracker-time-completed"
                                : "donation-tracker-time-pending"
                            }
                          `}
                        >

                          {item.time}

                        </span>

                      </div>

                    </div>

                  </motion.div>
                );
              })}

            </div>

          </div>

        </CardContent>

      </Card>

    </div>
  );
}

export default DonationTracker;