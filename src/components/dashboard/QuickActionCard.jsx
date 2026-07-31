import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function QuickActionCard({
  icon,
  title,
  description,
  color,
}) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 20,
      }}
      className="
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-slate-200/80
        bg-white
        p-7
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-emerald-200
        hover:shadow-xl
        cursor-pointer
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-12
          -top-12
          h-36
          w-36
          rounded-full
          bg-slate-100
          opacity-70
          blur-2xl
          transition-all
          duration-500
          group-hover:scale-150
          group-hover:bg-emerald-100
        "
      />

      {/* Icon */}

      <motion.div
        whileHover={{ rotate: 8, scale: 1.05 }}
        transition={{ duration: 0.25 }}
        className={`
          relative
          z-10
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          text-3xl
          text-white
          shadow-md
          ${color}
        `}
      >
        {icon}
      </motion.div>

      {/* Content */}

      <div className="relative z-10 mt-6 flex-1">

        <h3
          className="
            text-xl
            font-bold
            tracking-tight
            text-slate-900
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-3
            text-sm
            leading-7
            text-slate-500
          "
        >
          {description}
        </p>

      </div>

      {/* CTA */}

      <div
        className="
          relative
          z-10
          mt-8
          inline-flex
          items-center
          gap-2
          font-semibold
          text-emerald-600
          transition-all
          duration-300
          group-hover:gap-3
        "
      >
        <span>Start</span>

        <FaArrowRight
          className="
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </div>
    </motion.article>
  );
}

export default QuickActionCard;