import { motion } from "framer-motion";
import "./GreetingCard.css";

function GreetingCard() {
  return (
    <motion.section
      className="greeting-section"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="greeting-content">
        <span className="greeting-badge">
          ✨ Community Impact
        </span>

        <h1 className="greeting-title">
          ❤️ You're making a real difference!
        </h1>

        <p className="greeting-subtitle">
          Every donation you make helps reduce food waste, supports nearby
          communities, and brings hope to families who need it most.
        </p>
      </div>
    </motion.section>
  );
}

export default GreetingCard;