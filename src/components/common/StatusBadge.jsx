import React from "react";

function StatusBadge({
  status,
  variant = "neutral",
  className = "",
}) {
  const variantClasses = {
    success: "bg-emerald-100 text-emerald-800 border-emerald-200",
    active: "bg-emerald-100 text-emerald-800 border-emerald-200",
    verified: "bg-emerald-100 text-emerald-800 border-emerald-200",
    delivered: "bg-emerald-100 text-emerald-800 border-emerald-200",

    warning: "bg-amber-100 text-amber-800 border-amber-200",
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    in_transit: "bg-amber-100 text-amber-800 border-amber-200",

    danger: "bg-rose-100 text-rose-800 border-rose-200",
    error: "bg-rose-100 text-rose-800 border-rose-200",
    suspended: "bg-rose-100 text-rose-800 border-rose-200",
    urgent: "bg-rose-100 text-rose-800 border-rose-200",

    info: "bg-sky-100 text-sky-800 border-sky-200",

    neutral: "bg-slate-100 text-slate-700 border-slate-200",
  };

  const badgeColor =
    variantClasses[variant] || variantClasses.neutral;

  const formattedStatus = String(status)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <span
      role="status"
      className={`
        inline-flex
        items-center
        whitespace-nowrap
        rounded-full
        border
        px-2.5
        py-0.5
        text-[10px]
        font-extrabold
        transition-colors
        duration-200
        ${badgeColor}
        ${className}
      `}
    >
      {formattedStatus}
    </span>
  );
}

export default StatusBadge;