import { motion } from "framer-motion";
import {
  FaLeaf,
  FaRobot,
  FaMapMarkerAlt,
} from "react-icons/fa";

function DonateButton({ status }) {
  let text = "Rescue This Food";
  let icon = <FaLeaf />;

  if (status === "matching") {
    text = "Finding Nearby NGOs...";
    icon = <FaRobot className="animate-spin" />;
  }

  if (status === "scheduled") {
    text = "Pickup Scheduled";
    icon = <FaMapMarkerAlt />;
  }

  const isDisabled = status === "scheduled";

  return (
    <motion.button
      type="submit"
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
      className={`
        relative
        mt-8
        flex
        w-full
        items-center
        justify-center
        gap-3
        overflow-hidden
        rounded-3xl
        px-6
        py-5
        text-lg
        font-bold
        tracking-wide
        text-white
        shadow-lg
        transition-all
        duration-300

        ${
          status === "scheduled"
            ? `
              cursor-default
              bg-gradient-to-r
              from-sky-500
              to-cyan-600
            `
            : status === "matching"
            ? `
              cursor-wait
              bg-gradient-to-r
              from-amber-500
              to-orange-500
            `
            : `
              bg-gradient-to-r
              from-emerald-500
              via-emerald-600
              to-teal-600
              hover:shadow-2xl
            `
        }
      `}
    >
      {/* Shine Effect */}

      <span
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          -translate-x-full
          hover:translate-x-full
          transition-transform
          duration-1000
        "
      />

      {/* Content */}

      <span className="relative flex items-center gap-3">

        <span
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-2xl
            bg-white/20
            backdrop-blur-sm
            text-lg
          "
        >
          {icon}
        </span>

        <span>{text}</span>

      </span>
    </motion.button>
  );
}

export default DonateButton;