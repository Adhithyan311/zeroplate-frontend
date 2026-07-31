import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PlusCircle,
  ListFilter,
  MapPin,
  ShieldAlert,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";

const defaultActions = [
  {
    id: "create",
    title: "Create Donation",
    description: "Share surplus food with nearby NGOs.",
    icon: PlusCircle,
    color: "bg-emerald-500 text-white",
    path: "/donate",
  },
  {
    id: "donations",
    title: "View Donations",
    description: "Track active and previous donations.",
    icon: ListFilter,
    color: "bg-sky-500 text-white",
    path: "/donations",
  },
  {
    id: "ngos",
    title: "Find Nearby NGOs",
    description: "Locate trusted community partners.",
    icon: MapPin,
    color: "bg-teal-500 text-white",
    path: "/map",
  },
  {
    id: "rescue",
    title: "Emergency Rescue",
    description: "Request immediate food pickup.",
    icon: ShieldAlert,
    color: "bg-amber-500 text-white",
    isRescue: true,
  },
];

function QuickActions({
  actions = defaultActions,
  onToggleRescueMode,
}) {
  return (
    <Card
      padding="lg"
      className="mb-10 border border-slate-200 shadow-sm"
    >
      <CardHeader
        className="mb-6"
        action={
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Shortcuts
          </span>
        }
      >
        <CardTitle className="flex items-center gap-2 text-slate-900">
          <Sparkles className="h-5 w-5 text-emerald-600" />
          <span>Quick Actions</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {actions.map((action, index) => {
            const Icon = action.icon;

            const ActionCard = (
              <motion.div
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                transition={{
                  duration: 0.25,
                }}
                className="
                  group
                  relative
                  flex
                  h-full
                  cursor-pointer
                  flex-col
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-5
                  transition-all
                  duration-300
                  hover:border-emerald-200
                  hover:shadow-xl
                "
              >
                {/* Background Glow */}

                <div
                  className="
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    bg-slate-100
                    blur-2xl
                    transition-all
                    duration-500
                    group-hover:bg-emerald-100
                    group-hover:scale-150
                  "
                />

                <div className="relative z-10 flex h-full flex-col">
                  <div
                    className={`
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-2xl
                      shadow-md
                      ${action.color}
                    `}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="mt-5 flex-1">
                    <h3 className="text-lg font-bold tracking-tight text-slate-900">
                      {action.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {action.description}
                    </p>
                  </div>

                  <div
                    className="
                      mt-6
                      flex
                      items-center
                      gap-2
                      font-semibold
                      text-emerald-600
                      transition-all
                      duration-300
                      group-hover:gap-3
                    "
                  >
                    <span>Open</span>

                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );

            if (action.isRescue && onToggleRescueMode) {
              return (
                <div
                  key={action.id || index}
                  onClick={() => onToggleRescueMode(true)}
                >
                  {ActionCard}
                </div>
              );
            }

            return (
              <Link
                key={action.id || index}
                to={action.path || "#"}
                className="h-full"
              >
                {ActionCard}
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export default QuickActions;