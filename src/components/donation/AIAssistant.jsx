import { motion } from "framer-motion";
import {
  FaLeaf,
  FaGift,
  FaUtensils,
  FaCheckCircle,
} from "react-icons/fa";
import { BrainCircuit, Sparkles } from "lucide-react";

function AIAssistant() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: 1,
        y: [-4, 4, -4],
      }}
      transition={{
        opacity: { duration: 0.4 },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-emerald-200/60
        bg-gradient-to-br
        from-emerald-500
        via-emerald-600
        to-teal-600
        p-8
        text-white
        shadow-xl
        h-full
      "
    >
      {/* Background Effects */}

      <div
        className="
          absolute
          -top-20
          -right-16
          h-56
          w-56
          rounded-full
          bg-white/10
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-16
          -left-16
          h-40
          w-40
          rounded-full
          bg-emerald-300/20
          blur-3xl
        "
      />

      <div className="relative z-10 flex h-full flex-col">

        {/* Header */}

        <div className="flex items-start justify-between">

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-white/15
                backdrop-blur
                border
                border-white/20
              "
            >
              <BrainCircuit className="h-8 w-8" />
            </div>

            <div>

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white/20
                  bg-white/15
                  px-3
                  py-1
                  text-xs
                  font-semibold
                "
              >
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                AI Assistant
              </div>

              <h2 className="mt-3 text-3xl font-black">
                Zero AI
              </h2>

              <div className="mt-2 flex items-center gap-2 text-sm text-emerald-50">
                <span className="h-2.5 w-2.5 rounded-full bg-green-200 animate-pulse" />
                Online • Analyzing your donation
              </div>

            </div>

          </div>

        </div>

        {/* Description */}

        <p className="mt-6 max-w-md text-[15px] leading-7 text-emerald-50">
          AI analyzes your donation in real time and predicts its
          impact, freshness, and the number of people it can help.
        </p>

        {/* Stats */}

        <div className="mt-8 space-y-5">

          {/* Freshness */}

          <div>

            <div className="mb-3 flex items-center justify-between">

              <span className="flex items-center gap-2 font-medium">
                <FaLeaf />
                Freshness Score
              </span>

              <span className="font-bold text-lg">
                98%
              </span>

            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/20">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{
                  duration: 1.6,
                  ease: "easeOut",
                }}
                className="h-full rounded-full bg-white"
              />
            </div>

          </div>

          {/* KPI Cards */}

          <div className="grid grid-cols-2 gap-4">

            <div
              className="
                rounded-2xl
                border
                border-white/15
                bg-white/15
                p-4
                backdrop-blur
              "
            >
              <div className="mb-3 flex items-center gap-2 text-sm">
                <FaUtensils />
                Meals
              </div>

              <h3 className="text-3xl font-black">
                35
              </h3>

              <p className="mt-1 text-xs text-emerald-100">
                Estimated meals served
              </p>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-white/15
                bg-white/15
                p-4
                backdrop-blur
              "
            >
              <div className="mb-3 flex items-center gap-2 text-sm">
                <FaGift />
                Rewards
              </div>

              <h3 className="text-3xl font-black">
                +50 XP
              </h3>

              <p className="mt-1 text-xs text-emerald-100">
                Kindness points earned
              </p>
            </div>

          </div>

        </div>

        {/* Suggestions */}

        <div
          className="
            mt-8
            rounded-3xl
            border
            border-white/15
            bg-white/15
            p-5
            backdrop-blur
          "
        >
          <h3 className="mb-4 text-lg font-bold">
            AI Recommendations
          </h3>

          <div className="space-y-3 text-sm">

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-200" />
              Add an expiry time for more accurate matching.
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-200" />
              Seal food containers properly before pickup.
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-200" />
              Nearby NGOs will automatically receive notifications.
            </div>

          </div>

        </div>

        {/* Quote */}

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-white/15
            bg-white/10
            px-5
            py-4
            text-center
            text-sm
            leading-7
            text-emerald-50
            backdrop-blur
          "
        >
          💚 <span className="font-medium">
            "This donation could feed an entire family today."
          </span>
        </div>

      </div>
    </motion.div>
  );
}

export default AIAssistant;