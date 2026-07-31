import "./Impact.css";

import { motion } from "framer-motion";
import {
  FaUtensils,
  FaLeaf,
  FaUsers,
  FaHandsHelping,
} from "react-icons/fa";

const impactData = [
  {
    icon: <FaUtensils />,
    value: "12,845",
    label: "Meals Rescued",
    color: "green",
  },
  {
    icon: <FaLeaf />,
    value: "4.8 Tons",
    label: "Food Waste Prevented",
    color: "lime",
  },
  {
    icon: <FaUsers />,
    value: "8,420",
    label: "People Fed",
    color: "blue",
  },
  {
    icon: <FaHandsHelping />,
    value: "1,260",
    label: "Active Volunteers",
    color: "orange",
  },
];

function Impact() {
  return (
    <section id="impact" className="impact">

      <div className="impact-container">

        <motion.div
          className="impact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <p className="impact-subtitle">
            Our Impact
          </p>

          <h2 className="impact-title">
            Every Donation Creates Change ❤️
          </h2>

          <p className="impact-description">
            Together we're reducing food waste while feeding communities.
          </p>

        </motion.div>

        <div className="impact-grid">

          {impactData.map((item, index) => (

            <motion.div
              key={index}
              className="impact-card"
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
            >

              <div className={`impact-icon ${item.color}`}>
                {item.icon}
              </div>

              <h3>{item.value}</h3>

              <p>{item.label}</p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Impact;