import "./Rewards.css";

import { motion } from "framer-motion";
import {
  FaTshirt,
  FaGift,
  FaMugHot,
} from "react-icons/fa";

const rewards = [
  {
    icon: "🥉",
    title: "Bronze Plate",
    points: "500 Points",
  },
  {
    icon: "🥈",
    title: "Silver Plate",
    points: "1000 Points",
  },
  {
    icon: "🥇",
    title: "Gold Plate",
    points: "2500 Points",
  },
  {
    icon: <FaTshirt />,
    title: "ZeroPlate T-Shirt",
    points: "5000 Points",
  },
  {
    icon: <FaMugHot />,
    title: "Coffee Mug",
    points: "7000 Points",
  },
  {
    icon: <FaGift />,
    title: "Gift Hamper",
    points: "10000 Points",
  },
];

function Rewards() {
  return (
    <section className="rewards">

      <div className="rewards-container">

        <motion.div
          className="rewards-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <p className="rewards-subtitle">
            Rewards Program
          </p>

          <h2 className="rewards-title">
            Every Donation Earns Kindness Points
          </h2>

          <p className="rewards-description">
            Help more people, earn more points, unlock exclusive ZeroPlate rewards.
          </p>

        </motion.div>

        {/* Progress Card */}

        <div className="progress-card">

          <div className="progress-header">

            <h3>⭐ Current Points</h3>

            <span>650 / 1000</span>

          </div>

          <div className="progress-bar">

            <div className="progress-fill"></div>

          </div>

        </div>

        {/* Reward Cards */}

        <div className="rewards-grid">

          {rewards.map((reward, index) => (

            <motion.div
              key={index}
              className="reward-card"
              whileHover={{
                scale: 1.05,
                y: -6,
              }}
            >

              <div className="reward-icon">
                {reward.icon}
              </div>

              <h3>{reward.title}</h3>

              <p>{reward.points}</p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Rewards;