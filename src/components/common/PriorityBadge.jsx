import React from "react";

function PriorityBadge({ priorityLevel = "low", label, className = "" }) {
  const level = (priorityLevel || "low").toLowerCase();
  const displayLabel = label || (level === "high" ? "High Priority" : level === "medium" ? "Medium Priority" : "Low Priority");

  const getVariantStyles = () => {
    switch (level) {
      case "high":
        return "bg-rose-100/80 text-rose-700 border-rose-200";
      case "medium":
        return "bg-amber-100/80 text-amber-800 border-amber-200";
      case "low":
      default:
        return "bg-emerald-100/80 text-emerald-800 border-emerald-200";
    }
  };

  return (
    <span
      className={`inline-flex items-center text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${getVariantStyles()} ${className}`.trim()}
    >
      {displayLabel}
    </span>
  );
}

export default PriorityBadge;
