import React from "react";

/**
 * DashboardSection
 * Premium reusable section wrapper for dashboard content.
 * Maintains consistent spacing, typography, and alignment.
 */
function DashboardSection({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = "",
  headerClassName = "",
}) {
  return (
    <section
      className={`
        w-full
        mb-10
        ${className}
      `}
    >
      {(title || subtitle || action) && (
        <div
          className={`
            flex flex-col
            gap-4
            mb-6
            md:flex-row
            md:items-end
            md:justify-between
            ${headerClassName}
          `}
        >
          <div className="min-w-0">

            {title && (
              <div className="flex items-center gap-3">

                {Icon && (
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                    <Icon className="h-5 w-5" />
                  </div>
                )}

                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    {title}
                  </h2>

                  {subtitle && (
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {subtitle}
                    </p>
                  )}
                </div>

              </div>
            )}

            {!title && subtitle && (
              <p className="text-sm leading-6 text-slate-500">
                {subtitle}
              </p>
            )}

          </div>

          {action && (
            <div className="flex shrink-0 items-center">
              {action}
            </div>
          )}
        </div>
      )}

      <div className="w-full">
        {children}
      </div>
    </section>
  );
}

export default DashboardSection;