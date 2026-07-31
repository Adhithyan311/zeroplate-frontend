import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, Award, CheckCircle2, ChevronRight, Filter } from "lucide-react";
import Card, { CardHeader, CardTitle, CardContent } from "../common/Card";
import Button from "../common/Button";

const defaultMissions = [
  {
    id: "M-101",
    foodType: "Cooked Meals Pickup",
    donorName: "Kerala Food Bank",
    pickupLocation: "MG Road, Kochi",
    dropLocation: "Community Shelter, Kadavanthra",
    distance: "2.4 km",
    estimatedTime: "45 min",
    priority: "High Priority",
    priorityLevel: "high",
    rewardPoints: 120,
    expiresIn: "Expires in 45 min",
    iconBg: "bg-amber-100 text-amber-700",
    iconText: "🍲",
  },
  {
    id: "M-102",
    foodType: "Fruits & Vegetables",
    donorName: "Hope Foundation",
    pickupLocation: "Kaloor Market, Kochi",
    dropLocation: "Anand Haven Orphanage, Edappally",
    distance: "3.1 km",
    estimatedTime: "1 hr",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 80,
    expiresIn: "Expires in 3 hrs",
    iconBg: "bg-emerald-100 text-emerald-700",
    iconText: "🍎",
  },
  {
    id: "M-103",
    foodType: "Bakery Items",
    donorName: "Food Warriors",
    pickupLocation: "Panampilly Nagar, Kochi",
    dropLocation: "Elder Care Home, Vyttila",
    distance: "4.2 km",
    estimatedTime: "2 hrs",
    priority: "Medium Priority",
    priorityLevel: "medium",
    rewardPoints: 60,
    expiresIn: "Expires in 2 hrs",
    iconBg: "bg-orange-100 text-orange-700",
    iconText: "🥐",
  },
  {
    id: "M-104",
    foodType: "Packaged Food",
    donorName: "Helping Hands",
    pickupLocation: "Infopark Campus, Kakkanad",
    dropLocation: "Peace Mission Home, Aluva",
    distance: "5.6 km",
    estimatedTime: "2 hrs",
    priority: "Low Priority",
    priorityLevel: "low",
    rewardPoints: 50,
    expiresIn: "Expires in 5 hrs",
    iconBg: "bg-sky-100 text-sky-700",
    iconText: "📦",
  },
];

function MissionList({ missions = defaultMissions, onAcceptMission }) {
  const [acceptedId, setAcceptedId] = useState(null);
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");

  const handleAccept = (mission) => {
    setAcceptedId(mission.id);
    if (onAcceptMission) {
      onAcceptMission(mission);
    }
  };

  const getPriorityBadgeClass = (level) => {
    switch (level) {
      case "high":
        return "bg-rose-100 text-rose-700 border-rose-200";
      case "medium":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "low":
      default:
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
    }
  };

  return (
    <Card className="h-full flex flex-col bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-extrabold text-slate-900">
              Available Missions
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Choose a mission and start making an impact.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {missions.length} Available
            </span>
            <Link
              to="/available-missions"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 hover:underline ml-1"
            >
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Dropdown Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 mt-3 text-xs">
          <div className="flex items-center gap-2">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 font-medium focus:outline-none focus:border-emerald-500"
            >
              <option value="All">All Types</option>
              <option value="Meals">Meals</option>
              <option value="Produce">Produce</option>
              <option value="Bakery">Bakery</option>
            </select>

            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 font-medium focus:outline-none focus:border-emerald-500"
            >
              <option value="All">All Priority</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

          <div className="flex items-center gap-1 text-slate-500 font-medium">
            <span>Sort by:</span>
            <span className="font-bold text-slate-800">Nearest</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto max-h-[440px] p-4 space-y-3 custom-scrollbar">
        {missions.map((mission) => {
          const isAccepted = acceptedId === mission.id;
          return (
            <motion.div
              key={mission.id}
              whileHover={{ y: -2 }}
              className="group relative bg-slate-50/80 hover:bg-emerald-50/30 rounded-xl p-3.5 border border-slate-200/80 hover:border-emerald-300 transition-all duration-200"
            >
              <div className="flex items-center justify-between gap-3">
                {/* Left Thumbnail + Title */}
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${mission.iconBg}`}>
                    {mission.iconText}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-950 transition-colors">
                        {mission.foodType}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getPriorityBadgeClass(mission.priorityLevel)}`}>
                        {mission.priority}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {mission.donorName}
                    </p>

                    <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold mt-1">
                      <span>{mission.distance} <span className="font-normal text-slate-400">Distance</span></span>
                      <span>•</span>
                      <span>{mission.estimatedTime} <span className="font-normal text-slate-400">Expires in</span></span>
                    </div>
                  </div>
                </div>

                {/* Right Points & Action */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-slate-900">{mission.rewardPoints} pts</span>
                    <span className="text-[10px] text-slate-400 block font-medium">Reward</span>
                  </div>

                  <Button
                    variant={isAccepted ? "secondary" : "primary"}
                    size="sm"
                    disabled={isAccepted}
                    onClick={() => handleAccept(mission)}
                    icon={isAccepted ? CheckCircle2 : undefined}
                    className={isAccepted ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"}
                  >
                    {isAccepted ? "Accepted" : "Accept Mission"}
                  </Button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default MissionList;
