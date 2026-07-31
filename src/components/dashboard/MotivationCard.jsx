import React from "react";
import { motion } from "framer-motion";
import { Quote, Heart, Sparkles } from "lucide-react";
import Card, { CardContent } from "../common/Card";

const defaultMotivation = {
  quote: "One donated meal can brighten someone's entire day.",
  author: "ZeroPlate AI Community Impact",
  dailyImpact: "1,420 meals rescued across your region today 🌱",
};

function MotivationCard({ motivation = defaultMotivation }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <Card
        variant="hero"
        padding="lg"
        className="
          relative
          overflow-hidden
          mb-10
          border
          border-emerald-200/70
          bg-gradient-to-br
          from-emerald-50
          via-white
          to-teal-50
          shadow-sm
          hover:shadow-lg
          transition-all
          duration-300
        "
      >
        {/* Decorative Background */}
        <div
          className="
            absolute
            -right-10
            -top-10
            h-40
            w-40
            rounded-full
            bg-emerald-100/40
            blur-3xl
            pointer-events-none
          "
        />

        <CardContent className="relative z-10">
          <div className="flex items-start gap-5">

            {/* Quote Icon */}

            <div
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center
                rounded-2xl
                bg-emerald-600
                text-white
                shadow-md
              "
            >
              <Quote className="h-6 w-6" />
            </div>

            {/* Content */}

            <div className="flex-1">

              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                Daily Inspiration
              </div>

              <p
                className="
                  mt-4
                  text-lg
                  sm:text-xl
                  font-bold
                  italic
                  leading-relaxed
                  tracking-tight
                  text-slate-900
                "
              >
                “{motivation.quote}”
              </p>

              <div
                className="
                  mt-6
                  flex
                  flex-col
                  gap-3
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <span className="text-sm font-medium text-slate-500">
                  — {motivation.author}
                </span>

                <div
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-emerald-200
                    bg-white/80
                    px-4
                    py-2
                    text-sm
                    font-semibold
                    text-emerald-700
                    shadow-sm
                    backdrop-blur
                  "
                >
                  <Heart className="h-4 w-4 fill-emerald-600 text-emerald-600" />

                  <span>{motivation.dailyImpact}</span>
                </div>
              </div>

            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default MotivationCard;