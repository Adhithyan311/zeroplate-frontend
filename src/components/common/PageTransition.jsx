import React from "react";
import { motion } from "framer-motion";
import { MOTION_VARIANTS } from "../../styles/theme";

function PageTransition({ children, className = "" }) {
  return (
    <motion.div
      variants={MOTION_VARIANTS.fadeInUp}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default PageTransition;