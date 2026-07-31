import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { FaUser, FaUserShield } from "react-icons/fa";

import RoleCard from "../../components/auth/RoleCard";
import authLogo from "../../assets/auth-logo.png";

import "./LoginSelection.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const leftCard = {
  hidden: {
    opacity: 0,
    x: -50,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
};

const rightCard = {
  hidden: {
    opacity: 0,
    x: 50,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
};

function LoginSelection() {
  const location = useLocation();

  return (
    <section key={location.key || location.pathname} className="login-selection-page">

      {/* Background */}

      <div className="login-selection-grid-bg"></div>

      <motion.div
        className="login-selection-blob login-selection-blob-left"
        animate={{
          x: [0, 25, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="login-selection-blob login-selection-blob-right"
        animate={{
          x: [0, -20, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="login-selection-container"
        initial={{
          opacity: 0,
          scale: .98,
          y: 25,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: .7,
        }}
      >

        {/* Header */}

        <motion.div
          className="login-selection-header"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >

          <motion.img
            variants={fadeUp}
            src={authLogo}
            alt="ZeroPlate AI"
            className="login-selection-logo"
          />

          <motion.div variants={fadeUp}>

            <span className="login-selection-badge">
              AI Powered Food Rescue Platform
            </span>

          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="login-selection-title"
          >
            Welcome Back
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="login-selection-subtitle"
          >
            Select your portal to continue your journey with
            <span> ZeroPlate AI</span>
          </motion.p>

        </motion.div>

        {/* Cards */}

        <div className="login-selection-cards-wrapper">

          <motion.div
            className="login-selection-cards"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >

            <motion.div
              variants={leftCard}
              whileHover={{
                y: -10,
              }}
            >

              <RoleCard
                icon={<FaUser />}
                title="User"
                features={[
                  "Donate surplus food",
                  "Track your donations",
                  "Earn kindness rewards",
                ]}
                buttonText="Continue"
                to="/login"
                color="green"
              />

            </motion.div>

            <motion.div
              variants={rightCard}
              whileHover={{
                y: -10,
              }}
            >

              <RoleCard
                icon={<FaUserShield />}
                title="Administrator"
                features={[
                  "Manage users & NGOs",
                  "Verify donations",
                  "Platform analytics",
                ]}
                buttonText="Admin Login"
                to="/admin-login"
                color="blue"
              />

            </motion.div>

          </motion.div>

        </div>

      </motion.div>

    </section>
  );
}

export default LoginSelection;