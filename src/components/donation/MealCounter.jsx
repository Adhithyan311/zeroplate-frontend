import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaMinus, FaPlus, FaUsers } from "react-icons/fa";

function MealCounter() {
  const [count, setCount] = useState(20);

  return (
    <div>
      {/* Header */}

      <div className="mb-6">

        <label
          className="
            block
            text-lg
            font-bold
            text-slate-900
          "
        >
          🍽 Estimated Meals
        </label>

        <p className="mt-1 text-sm text-slate-500">
          Estimate how many people can benefit from this donation.
        </p>

      </div>

      {/* Counter Card */}

      <div
        className="
          rounded-3xl
          border
          border-emerald-100
          bg-gradient-to-br
          from-emerald-50
          to-white
          p-8
          shadow-sm
        "
      >
        {/* Counter */}

        <div
          className="
            flex
            items-center
            justify-center
            gap-8
          "
        >
          {/* Minus */}

          <motion.button
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            whileTap={{
              scale: 0.95,
            }}
            type="button"
            onClick={() => {
              if (count > 1) setCount(count - 1);
            }}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-slate-200
              bg-white
              text-slate-700
              shadow-sm
              transition-all
              hover:border-emerald-300
              hover:text-emerald-600
              hover:shadow-md
            "
          >
            <FaMinus />
          </motion.button>

          {/* Count */}

          <div className="min-w-[140px] text-center">

            <AnimatePresence mode="wait">

              <motion.h2
                key={count}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -15,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="
                  text-6xl
                  font-black
                  tracking-tight
                  text-emerald-600
                "
              >
                {count}
              </motion.h2>

            </AnimatePresence>

            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              Meals
            </p>

          </div>

          {/* Plus */}

          <motion.button
            whileHover={{
              scale: 1.05,
              y: -2,
            }}
            whileTap={{
              scale: 0.95,
            }}
            type="button"
            onClick={() => setCount(count + 1)}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-r
              from-emerald-500
              to-teal-600
              text-white
              shadow-lg
              transition-all
              hover:shadow-xl
            "
          >
            <FaPlus />
          </motion.button>
        </div>

        {/* Divider */}

        <div className="my-8 h-px bg-emerald-100" />

        {/* Impact Card */}

        <motion.div
          layout
          className="
            flex
            items-center
            justify-center
            gap-4
            rounded-2xl
            border
            border-emerald-200
            bg-white
            px-6
            py-5
            shadow-sm
          "
        >
          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              bg-emerald-100
              text-emerald-600
            "
          >
            <FaUsers className="text-lg" />
          </div>

          <div className="text-left">

            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Estimated Impact
            </p>

            <p className="mt-1 text-base font-semibold text-slate-800">
              This donation can help{" "}
              <span className="font-black text-emerald-600">
                {count} people
              </span>{" "}
              🌱
            </p>

          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default MealCounter;