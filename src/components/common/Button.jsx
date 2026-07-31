import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import "./Button.css";

const Button = React.forwardRef(({
  children,
  onClick,
  variant = "primary", // primary, secondary, outline, ghost, danger
  size = "md", // sm, md, lg
  fullWidth = false,
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = "left",
  className = "",
  type = "button",
  ...props
}, ref) => {
  const isBtnDisabled = disabled || isLoading;

  const baseClasses = `zp-btn zp-btn-${variant} zp-btn-${size} ${fullWidth ? "zp-btn-full" : ""} ${isBtnDisabled ? "zp-btn-disabled" : ""} ${className}`;

  return (
    <motion.button
      ref={ref}
      whileHover={!isBtnDisabled ? { scale: 1.02 } : {}}
      whileTap={!isBtnDisabled ? { scale: 0.98 } : {}}
      transition={{ duration: 0.15, ease: "easeOut" }}
      type={type}
      onClick={onClick}
      disabled={isBtnDisabled}
      className={baseClasses}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-current mr-1.5" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === "left" && <Icon className="w-4 h-4 shrink-0" />}
          <span>{children}</span>
          {Icon && iconPosition === "right" && <Icon className="w-4 h-4 shrink-0" />}
        </>
      )}
    </motion.button>
  );
});

Button.displayName = "Button";

export default Button;