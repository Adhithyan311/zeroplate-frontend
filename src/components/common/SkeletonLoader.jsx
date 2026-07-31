import React from "react";

function SkeletonLoader({ variant = "card", count = 1, className = "" }) {
  const renderItem = (index) => {
    if (variant === "table") {
      return (
        <div key={index} className="flex items-center justify-between p-4 bg-slate-100 rounded-2xl animate-pulse space-x-4">
          <div className="h-4 bg-slate-200 rounded w-1/4" />
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-4 bg-slate-200 rounded w-1/6" />
          <div className="h-6 bg-slate-200 rounded-full w-16" />
        </div>
      );
    }

    if (variant === "stat") {
      return (
        <div key={index} className="p-5 bg-white border border-slate-200 rounded-2xl animate-pulse space-y-3">
          <div className="flex justify-between items-center">
            <div className="h-3 bg-slate-200 rounded w-1/3" />
            <div className="w-8 h-8 rounded-xl bg-slate-200" />
          </div>
          <div className="h-8 bg-slate-200 rounded w-1/2" />
          <div className="h-3 bg-slate-200 rounded w-2/3" />
        </div>
      );
    }

    if (variant === "text") {
      return (
        <div key={index} className="space-y-2 animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-200 rounded w-1/2" />
        </div>
      );
    }

    // Default: Card Skeleton
    return (
      <div key={index} className="p-5 bg-white border border-slate-200 rounded-3xl animate-pulse space-y-4">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="h-5 bg-slate-200 rounded-full w-20" />
        </div>
        <div className="h-10 bg-slate-200 rounded-xl w-full" />
        <div className="flex justify-between pt-2">
          <div className="h-3 bg-slate-200 rounded w-1/4" />
          <div className="h-3 bg-slate-200 rounded w-1/4" />
        </div>
      </div>
    );
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, idx) => renderItem(idx))}
    </div>
  );
}

export default SkeletonLoader;
