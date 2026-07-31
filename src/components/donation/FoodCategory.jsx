import { useState } from "react";
import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const categories = [
  { emoji: "🍛", name: "Cooked Meals" },
  { emoji: "🥖", name: "Bakery" },
  { emoji: "🍎", name: "Fruits" },
  { emoji: "🥬", name: "Vegetables" },
  { emoji: "🥤", name: "Beverages" },
  { emoji: "📦", name: "Packaged Food" },
];

function FoodCategory() {
  const [selected, setSelected] = useState("");

  return (
    <div>
      {/* Section Header */}

      <div className="mb-6">

        <label
          className="
            block
            text-lg
            font-bold
            text-slate-900
          "
        >
          Food Category
        </label>

        <p className="mt-1 text-sm text-slate-500">
          Choose the category that best describes your donation.
        </p>

      </div>

      {/* Category Grid */}

      <div
        className="
          grid
          grid-cols-2
          gap-5
          lg:grid-cols-3
        "
      >
        {categories.map((category) => (
          <motion.button
            key={category.name}
            type="button"
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() => setSelected(category.name)}
            className={`
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              p-6
              text-left
              transition-all
              duration-300

              ${
                selected === category.name
                  ? `
                    border-emerald-500
                    bg-gradient-to-br
                    from-emerald-500
                    to-teal-600
                    text-white
                    shadow-xl
                  `
                  : `
                    border-slate-200
                    bg-white
                    hover:border-emerald-300
                    hover:bg-emerald-50/40
                    hover:shadow-lg
                  `
              }
            `}
          >
            {/* Selected Badge */}

            {selected === category.name && (
              <div
                className="
                  absolute
                  right-4
                  top-4
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  bg-white/20
                  backdrop-blur-sm
                "
              >
                <FaCheckCircle className="text-white text-lg" />
              </div>
            )}

            {/* Emoji */}

            <div
              className={`
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                text-4xl
                transition-all
                duration-300

                ${
                  selected === category.name
                    ? "bg-white/15"
                    : "bg-emerald-50"
                }
              `}
            >
              {category.emoji}
            </div>

            {/* Content */}

            <div className="mt-5">

              <h3
                className={`
                  text-base
                  font-bold

                  ${
                    selected === category.name
                      ? "text-white"
                      : "text-slate-900"
                  }
                `}
              >
                {category.name}
              </h3>

              <p
                className={`
                  mt-2
                  text-sm
                  leading-6

                  ${
                    selected === category.name
                      ? "text-emerald-50"
                      : "text-slate-500"
                  }
                `}
              >
                Select this category for your donation.
              </p>

            </div>

            {/* Bottom Highlight */}

            {selected === category.name && (
              <motion.div
                layoutId="categoryIndicator"
                className="
                  absolute
                  bottom-0
                  left-0
                  h-1
                  w-full
                  bg-white
                "
              />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default FoodCategory;