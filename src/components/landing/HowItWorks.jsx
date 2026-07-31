import "./HowItWorks.css";

import { motion } from "framer-motion";
import {
  FaBoxOpen,
  FaRobot,
  FaTruck,
  FaHandsHelping,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaBoxOpen />,
    title: "Donate Food",
    description:
      "Restaurants, hotels and individuals upload surplus food.",
    color: "green",
  },
  {
    icon: <FaRobot />,
    title: "AI Matches",
    description:
      "ZeroPlate AI finds the nearest NGO and best delivery route.",
    color: "blue",
  },
  {
    icon: <FaTruck />,
    title: "Quick Delivery",
    description:
      "A volunteer or NGO collects and delivers the food safely.",
    color: "orange",
  },
  {
    icon: <FaHandsHelping />,
    title: "Feed Families",
    description:
      "Fresh food reaches people instead of ending up as waste.",
    color: "pink",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works">

      <div className="how-container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="how-header"
        >
          <p className="how-subtitle">
            How It Works
          </p>

          <h2 className="how-title">
            Saving Food in 4 Simple Steps
          </h2>

          <p className="how-description">
            ZeroPlate AI makes food donation fast, intelligent and rewarding.
          </p>
        </motion.div>

        <div className="how-grid">

          {steps.map((step, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="how-card"
            >

              <div className={`how-icon ${step.color}`}>
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;