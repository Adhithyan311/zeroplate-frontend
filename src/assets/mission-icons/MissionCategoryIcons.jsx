import React from "react";
import { Utensils, Apple, Croissant, Package, Milk } from "lucide-react";

export function CategoryThumbnail({ category = "Cooked Meals", className = "" }) {
  const cat = (category || "").toLowerCase();

  if (cat.includes("cooked") || cat.includes("meal")) {
    return (
      <div className={`w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 shrink-0 ${className}`}>
        <Utensils className="w-6 h-6" />
      </div>
    );
  }

  if (cat.includes("produce") || cat.includes("fruit") || cat.includes("veg")) {
    return (
      <div className={`w-12 h-12 rounded-xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600 shrink-0 ${className}`}>
        <Apple className="w-6 h-6" />
      </div>
    );
  }

  if (cat.includes("bakery") || cat.includes("bread")) {
    return (
      <div className={`w-12 h-12 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center text-orange-600 shrink-0 ${className}`}>
        <Croissant className="w-6 h-6" />
      </div>
    );
  }

  if (cat.includes("dairy") || cat.includes("milk")) {
    return (
      <div className={`w-12 h-12 rounded-xl bg-sky-50 border border-sky-200/60 flex items-center justify-center text-sky-600 shrink-0 ${className}`}>
        <Milk className="w-6 h-6" />
      </div>
    );
  }

  // Packaged / Default
  return (
    <div className={`w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center text-indigo-600 shrink-0 ${className}`}>
      <Package className="w-6 h-6" />
    </div>
  );
}

export default CategoryThumbnail;
