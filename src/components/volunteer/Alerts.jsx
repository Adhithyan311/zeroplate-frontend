import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldAlert, Clock, MapPin, ArrowRight } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";
import Button from "../common/Button";

const defaultAlerts = [
  {
    id: "ALT-01",
    title: "Cooked Meals Expiring Soon",
    donor: "Kerala Food Bank",
    location: "Vyttila, Kochi",
    distance: "1.8 km away",
    expiresIn: "Expires in 30 minutes",
    priority: "High Priority",
    rewardPoints: 150,
  },
  {
    id: "ALT-02",
    title: "Fruits & Vegetables Surplus",
    donor: "Kaloor Market",
    location: "Kaloor, Kochi",
    distance: "2.3 km away",
    expiresIn: "Expires in 45 minutes",
    priority: "Medium Priority",
    rewardPoints: 100,
  },
  {
    id: "ALT-03",
    title: "Bakery Items Emergency Pickup",
    donor: "Food Warriors",
    location: "Panampilly Nagar, Kochi",
    distance: "3.1 km away",
    expiresIn: "Expires in 1 hour",
    priority: "Medium Priority",
    rewardPoints: 80,
  },
];

function Alerts({ alerts = defaultAlerts, onQuickAccept }) {
  return (
    <Card className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden mb-6">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>Emergency Alerts</span>
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              High priority alerts that need immediate attention.
            </p>
          </div>

          <Link
            to="/emergency-alerts"
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1 hover:underline"
          >
            <span>View All Alerts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="pt-2 space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100/70 transition-colors"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                  {alert.priority}
                </span>
                <h4 className="text-sm font-bold text-slate-900">{alert.title}</h4>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                <span className="text-rose-600 font-semibold">{alert.expiresIn}</span>
                <span>•</span>
                <span>{alert.distance}</span>
                <span>•</span>
                <span>{alert.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-between sm:justify-end shrink-0">
              <span className="text-xs font-extrabold text-slate-900">{alert.rewardPoints} pts</span>

              <Button
                variant="primary"
                size="sm"
                onClick={() => onQuickAccept && onQuickAccept(alert)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
              >
                Accept Now
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default Alerts;
