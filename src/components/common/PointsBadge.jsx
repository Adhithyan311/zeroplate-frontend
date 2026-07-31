import React from "react";
import { Award } from "lucide-react";

function PointsBadge({ points = 0, prefix = "+", suffix = "pts", className = "" }) {
  return (
    <div
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60 text-xs font-extrabold ${className}`.trim()}
    >
      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
      <span>{prefix}{points} {suffix}</span>
    </div>
  );
}

export default PointsBadge;
