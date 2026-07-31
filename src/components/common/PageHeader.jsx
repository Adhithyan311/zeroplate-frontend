import React from "react";

function PageHeader({
  title,
  subtitle,
  badgeText,
  actions,
  className = "",
}) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 ${className}`}>
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {title}
          </h1>
          {badgeText && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold">
              {badgeText}
            </span>
          )}
        </div>
        {subtitle && <p className="text-sm text-slate-500 mt-1 font-medium leading-relaxed">{subtitle}</p>}
      </div>

      {actions && <div className="flex items-center gap-2.5 self-start sm:self-auto">{actions}</div>}
    </div>
  );
}

export default PageHeader;
