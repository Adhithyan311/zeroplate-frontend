import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaClock,
  FaMapMarkerAlt,
  FaUtensils,
} from "react-icons/fa";

function DonationCard({
  food,
  ngo,
  location,
  status,
  time,
}) {
  const statusColor = {
    Pending:
      "bg-amber-50 text-amber-700 border border-amber-200",

    Picked:
      "bg-sky-50 text-sky-700 border border-sky-200",

    Delivered:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="
        group
        flex
        flex-col
        h-full
        rounded-3xl
        border
        border-slate-200/80
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:border-emerald-200
        hover:shadow-xl
      "
    >
      {/* Header */}

      <div className="flex items-start justify-between gap-4">

        <div className="flex items-center gap-4 min-w-0">

          <div
            className="
              flex
              h-14
              w-14
              shrink-0
              items-center
              justify-center
              rounded-2xl
              bg-emerald-50
              text-xl
              text-emerald-600
            "
          >
            <FaUtensils />
          </div>

          <div className="min-w-0">

            <h3
              className="
                truncate
                text-lg
                font-bold
                text-slate-900
              "
            >
              {food}
            </h3>

            <p
              className="
                mt-1
                text-sm
                font-medium
                text-slate-500
              "
            >
              🤝 {ngo}
            </p>

          </div>

        </div>

        <span
          className={`
            inline-flex
            items-center
            rounded-full
            px-3
            py-1.5
            text-xs
            font-semibold
            whitespace-nowrap
            ${statusColor[status]}
          `}
        >
          {status}
        </span>

      </div>

      {/* Information */}

      <div
        className="
          mt-6
          space-y-4
          border-t
          border-slate-100
          pt-5
        "
      >
        <div className="flex items-center gap-3 text-sm text-slate-600">

          <FaMapMarkerAlt className="text-emerald-600 shrink-0" />

          <span className="truncate">
            {location}
          </span>

        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600">

          <FaClock className="text-emerald-600 shrink-0" />

          <span>{time}</span>

        </div>
      </div>

      {/* Button */}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="
          mt-6
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-emerald-600
          px-5
          py-3
          font-semibold
          text-white
          transition-colors
          duration-300
          hover:bg-emerald-700
        "
      >
        View Details

        <FaArrowRight
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </motion.button>

    </motion.article>
  );
}

export default DonationCard;