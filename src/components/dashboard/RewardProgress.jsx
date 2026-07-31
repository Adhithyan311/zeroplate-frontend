import React from "react";
import { motion } from "framer-motion";
import {
  Star,
  Award,
  Gift,
  TrendingUp,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";

import Badge from "../common/Badge";

function RewardProgress({
  level = "Level 4 - Food Hero",
  currentXp = 650,
  targetXp = 1000,
  nextReward = "Exclusive Badge",
}) {
  const percentage = Math.min(
    100,
    Math.round((currentXp / targetXp) * 100)
  );

  return (
    <Card
      padding="lg"
      className="
        h-full
        border
        border-slate-200
        shadow-sm
      "
    >
      <CardHeader
        className="mb-6"
        action={
          <Badge variant="warning" icon={Star}>
            {level}
          </Badge>
        }
      >
        <CardTitle className="text-slate-900">
          Kindness Level
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 pt-0">
        {/* Progress */}

        <div>

          <div className="mb-3 flex items-center justify-between">

            <div>
              <p className="text-sm font-semibold text-slate-700">
                Level Progress
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Keep donating to unlock your next achievement.
              </p>
            </div>

            <div className="text-right">
              <p className="text-lg font-bold text-emerald-600">
                {percentage}%
              </p>

              <span className="text-xs font-medium text-slate-500">
                {currentXp} / {targetXp} XP
              </span>
            </div>

          </div>

          <div
            className="
              h-3.5
              overflow-hidden
              rounded-full
              border
              border-slate-200
              bg-slate-100
              p-0.5
            "
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${percentage}%`,
              }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
              }}
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-emerald-500
                via-emerald-500
                to-teal-500
              "
            />
          </div>

        </div>

        {/* Reward Card */}

        <div
          className="
            rounded-3xl
            border
            border-amber-200
            bg-gradient-to-r
            from-amber-50
            to-orange-50
            p-5
          "
        >
          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-4">

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-amber-500
                  text-white
                  shadow-md
                "
              >
                <Gift className="h-6 w-6" />
              </div>

              <div>

                <span
                  className="
                    text-[11px]
                    font-bold
                    uppercase
                    tracking-[0.18em]
                    text-amber-700
                  "
                >
                  Next Reward
                </span>

                <h4 className="mt-1 text-base font-bold text-slate-900">
                  {nextReward}
                </h4>

              </div>

            </div>

            <Award className="h-7 w-7 text-amber-500" />

          </div>
        </div>

        {/* Motivation */}

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            bg-emerald-50
            px-4
            py-3
            border
            border-emerald-100
          "
        >
          <TrendingUp className="h-5 w-5 text-emerald-600 shrink-0" />

          <p className="text-sm font-medium text-emerald-700">
            You're only{" "}
            <span className="font-bold">
              {targetXp - currentXp} XP
            </span>{" "}
            away from reaching the next level.
          </p>
        </div>

      </CardContent>
    </Card>
  );
}

export default RewardProgress;