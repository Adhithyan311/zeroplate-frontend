import React from "react";
import "./Badge.css";

const Badge = ({
  children,
  variant = "emerald", // emerald, success, warning, danger, info, neutral
  size = "md", // sm, md, lg
  dot = false,
  icon: Icon,
  className = "",
  ...props
}) => {
  const badgeClasses = [
    "zp-badge",
    `zp-badge-${variant}`,
    `zp-badge-${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={badgeClasses} {...props}>
      {dot && <span className="zp-badge-dot" />}

      {Icon && (
        <Icon
          className="
            w-3
            h-3
            shrink-0
          "
        />
      )}

      <span>{children}</span>
    </span>
  );
};

export default Badge;