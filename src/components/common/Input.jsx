import React from "react";
import "./Input.css";

const Input = React.forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  rightElement,
  type = "text",
  className = "",
  containerClassName = "",
  id,
  required,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={`zp-input-group ${containerClassName}`}>
      {label && (
        <label htmlFor={inputId} className="zp-label">
          <span>
            {label} {required && <span className="text-emerald-500">*</span>}
          </span>
        </label>
      )}

      <div className="zp-input-wrapper">
        {Icon && (
          <div className="zp-input-icon-left">
            <Icon className="w-5 h-5 text-slate-400" />
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          className={`
            zp-input
            ${Icon ? "zp-input-has-left-icon" : ""}
            ${rightElement ? "zp-input-has-right-icon" : ""}
            ${error ? "zp-input-error" : ""}
            ${className}
          `.trim()}
          {...props}
        />

        {rightElement && (
          <div className="zp-input-icon-right">
            {rightElement}
          </div>
        )}
      </div>

      {error ? (
        <span className="zp-error-message">{error}</span>
      ) : helperText ? (
        <span className="zp-helper-text">{helperText}</span>
      ) : null}
    </div>
  );
});

Input.displayName = "Input";

export const Select = React.forwardRef(({
  label,
  error,
  options = [],
  children,
  className = "",
  containerClassName = "",
  id,
  required,
  ...props
}, ref) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={`zp-input-group ${containerClassName}`}>
      {label && (
        <label htmlFor={selectId} className="zp-label">
          <span>
            {label} {required && <span className="text-emerald-500">*</span>}
          </span>
        </label>
      )}

      <select
        ref={ref}
        id={selectId}
        className={`zp-input ${error ? "zp-input-error" : ""} ${className}`}
        {...props}
      >
        {children ? children : options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <span className="zp-error-message">{error}</span>}
    </div>
  );
});

Select.displayName = "Select";

export const Toggle = ({ enabled, onChange, label, description }) => {
  return (
    <div className="flex items-center justify-between py-2">
      {(label || description) && (
        <div className="flex flex-col">
          {label && <span className="text-sm font-semibold text-slate-900">{label}</span>}
          {description && <span className="text-xs text-slate-500">{description}</span>}
        </div>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => onChange && onChange(!enabled)}
        className={`zp-toggle ${enabled ? "zp-toggle-bg-on" : "zp-toggle-bg-off"}`}
      >
        <span className={`zp-toggle-thumb ${enabled ? "zp-toggle-thumb-on" : ""}`} />
      </button>
    </div>
  );
};

export default Input;