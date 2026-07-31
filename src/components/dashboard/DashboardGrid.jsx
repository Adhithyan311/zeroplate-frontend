import React from "react";

/**
 * DashboardGrid
 * Premium responsive grid for dashboard layouts.
 * Focused on consistent spacing and clean alignment.
 */
function DashboardGrid({
  children,
  cols = 3,
  gap = "md",
  className = "",
}) {
  const columnClasses = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",

    "1-2":
      "grid-cols-1 xl:grid-cols-3 [&>*:first-child]:xl:col-span-1 [&>*:nth-child(2)]:xl:col-span-2",

    "2-1":
      "grid-cols-1 xl:grid-cols-3 [&>*:first-child]:xl:col-span-2 [&>*:nth-child(2)]:xl:col-span-1",

    "3-1":
      "grid-cols-1 xl:grid-cols-4 [&>*:first-child]:xl:col-span-3 [&>*:nth-child(2)]:xl:col-span-1",

    "1-3":
      "grid-cols-1 xl:grid-cols-4 [&>*:first-child]:xl:col-span-1 [&>*:nth-child(2)]:xl:col-span-3",

    "2-2":
      "grid-cols-1 lg:grid-cols-2",
  };

  const gapClasses = {
    xs: "gap-3",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-10",
  };

  return (
    <section
      className={`
        grid
        ${columnClasses[cols] || columnClasses[3]}
        ${gapClasses[gap] || gapClasses.md}
        items-start
        w-full
        ${className}
      `}
    >
      {children}
    </section>
  );
}

export default DashboardGrid;