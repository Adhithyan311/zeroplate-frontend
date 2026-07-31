import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Calendar,
  ArrowRight,
  Utensils,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";
import Badge from "../common/Badge";

import "./RecentDonations.css";

const sampleDonations = [
  {
    id: 1,
    title: "Veg Meals",
    meta: "2.5 kg • Kerala Food Bank",
    date: "09 Jun, 2025 • 06:30 PM",
    status: "Completed",
    iconBg: "donation-icon-amber",
  },
  {
    id: 2,
    title: "Fruits & Vegetables",
    meta: "3.8 kg • Hope Foundation",
    date: "01 Jun, 2025 • 11:20 AM",
    status: "Completed",
    iconBg: "donation-icon-emerald",
  },
  {
    id: 3,
    title: "Cooked Meals",
    meta: "4.2 kg • Care & Share NGO",
    date: "30 May, 2025 • 07:15 PM",
    status: "Completed",
    iconBg: "donation-icon-orange",
  },
  {
    id: 4,
    title: "Packed Food",
    meta: "2.0 kg • Helping Hands",
    date: "25 May, 2025 • 05:30 PM",
    status: "Completed",
    iconBg: "donation-icon-sky",
  },
];

function RecentDonations({
  donations = sampleDonations,
}) {
  return (
    <Card
      padding="lg"
      className="recent-donations-card"
    >
      <CardHeader
        className="recent-donations-header"
        action={
          <Link
            to="/donations"
            className="recent-donations-view-all"
          >
            <span>View All</span>

            <ArrowRight className="recent-donations-arrow" />
          </Link>
        }
      >
        <CardTitle className="recent-donations-title">
          Recent Donations
        </CardTitle>
      </CardHeader>

      <CardContent className="recent-donations-content">

        {donations.map((item, index) => (

          <motion.div
            key={item.id || index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: index * 0.06,
            }}
            whileHover={{ y: -3 }}
            className="recent-donation-item"
          >

            <div className="recent-donation-left">

              <div
                className={`recent-donation-icon ${item.iconBg}`}
              >

                <Utensils className="recent-donation-icon-svg" />

              </div>

              <div className="recent-donation-details">

                <h3 className="recent-donation-name">

                  {item.title}

                </h3>

                <p className="recent-donation-meta">

                  {item.meta}

                </p>

                <div className="recent-donation-date">

                  <Calendar className="recent-donation-date-icon" />

                  <span>

                    {item.date}

                  </span>

                </div>

              </div>

            </div>

            <div className="recent-donation-status">

              <Badge
                variant="success"
                size="sm"
              >
                {item.status}
              </Badge>

            </div>

          </motion.div>

        ))}

      </CardContent>
    </Card>
  );
}

export default RecentDonations;