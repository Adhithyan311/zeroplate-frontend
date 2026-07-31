import React from "react";
import { motion } from "framer-motion";
import "./Card.css";

const Card = ({
  children,
  variant = "default", // default, glass, flat, hero
  padding = "md", // none, sm, md, lg
  hover = true,
  className = "",
  onClick,
  animated = false,
  ...props
}) => {
  const cardClasses = `
    zp-card
    ${variant !== "default" ? `zp-card-${variant}` : ""}
    ${padding !== "none" ? `zp-card-padding-${padding}` : ""}
    ${hover ? "zp-card-hover" : ""}
    ${className}
  `.trim();

  if (animated) {
    return (
      <motion.div
        whileHover={hover ? { y: -3 } : {}}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={cardClasses}
        onClick={onClick}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={cardClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = "", action }) => (
  <div className={`flex items-center justify-between pb-4 border-b border-slate-100 ${className}`}>
    <div>{children}</div>
    {action && <div>{action}</div>}
  </div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-bold text-slate-900 ${className}`}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-slate-500 mt-0.5 ${className}`}>
    {children}
  </p>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={`pt-4 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = "" }) => (
  <div className={`pt-4 mt-4 border-t border-slate-100 flex items-center justify-between ${className}`}>
    {children}
  </div>
);

export default Card;