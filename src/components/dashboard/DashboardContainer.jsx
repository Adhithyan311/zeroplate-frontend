import React from "react";

/**
 * DashboardContainer
 * Premium dashboard wrapper with consistent spacing,
 * centered layout, and responsive padding.
 */
function DashboardContainer({
  children,
  maxWidth = "max-w-7xl",
  className = "",
  padded = true,
}) {
  return (
    <main
      className={`
        w-full
        ${maxWidth}
        mx-auto
        ${padded ? "px-5 py-6 sm:px-6 lg:px-8 lg:py-8 xl:px-10" : ""}
        ${className}
      `}
    >
      {children}
    </main>
  );
}

export default DashboardContainer;