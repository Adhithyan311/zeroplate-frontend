import "./Partners.css";

import { motion } from "framer-motion";
import {
  FaHotel,
  FaStore,
  FaUtensils,
  FaSchool,
  FaHospital,
} from "react-icons/fa";

const partners = [
  {
    icon: <FaHotel />,
    title: "Hotels",
  },
  {
    icon: <FaUtensils />,
    title: "Restaurants",
  },
  {
    icon: <FaStore />,
    title: "Supermarkets",
  },
  {
    icon: <FaSchool />,
    title: "Colleges",
  },
  {
    icon: <FaHospital />,
    title: "NGOs",
  },
];

function Partners() {
  return (
    <section className="partners">

      <div className="partners-container">

        <motion.div
          className="partners-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <h2 className="partners-title">
            Trusted By
          </h2>

          <p className="partners-description">
            Building a stronger community together.
          </p>

        </motion.div>

        <div className="partners-grid">

          {partners.map((partner, index) => (

            <motion.div
              key={index}
              className="partner-card"
              whileHover={{
                scale: 1.08,
                y: -6,
              }}
            >

              <div className="partner-icon">
                {partner.icon}
              </div>

              <h3>{partner.title}</h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Partners;