import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import "./EmptyState.css";

const EmptyState = ({
  icon: Icon,
  title,
  description,
  buttonText,
  onButtonClick,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`zp-empty-state ${className}`}
    >
      {Icon && (
        <div className="zp-empty-icon-box">
          <Icon className="w-8 h-8" />
        </div>
      )}

      <h3 className="text-xl font-bold text-slate-900 mb-1">
        {title}
      </h3>

      <p className="text-sm text-slate-500 max-w-md mb-6 leading-relaxed">
        {description}
      </p>

      {buttonText && onButtonClick && (
        <Button variant="primary" size="md" onClick={onButtonClick}>
          {buttonText}
        </Button>
      )}
    </motion.div>
  );
};

export default EmptyState;