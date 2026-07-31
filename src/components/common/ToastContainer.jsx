import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  X,
} from "lucide-react";

function ToastContainer({ toasts = [], onDismiss }) {
  const getIcon = (type) => {
    switch (type) {
      case "error":
        return (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50">
            <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0" />
          </div>
        );

      case "warning":
        return (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          </div>
        );

      case "info":
        return (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50">
            <Info className="w-5 h-5 text-sky-600 shrink-0" />
          </div>
        );

      case "success":
      default:
        return (
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          </div>
        );
    }
  };

  const getStyle = (type) => {
    switch (type) {
      case "error":
        return "bg-white border-rose-200";

      case "warning":
        return "bg-white border-amber-200";

      case "info":
        return "bg-white border-sky-200";

      case "success":
      default:
        return "bg-white border-emerald-200";
    }
  };

  return (
    <div
      className="fixed bottom-5 left-1/2 z-50 flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            role="alert"
            initial={{
              opacity: 0,
              y: 18,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 18,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 28,
            }}
            className={`
              pointer-events-auto
              w-full
              rounded-2xl
              border
              p-3.5
              flex
              items-center
              justify-between
              gap-3
              shadow-[0_8px_30px_rgba(15,23,42,0.10)]
              backdrop-blur-sm
              ${getStyle(toast.type)}
            `}
          >
            <div className="flex min-w-0 items-center gap-3">
              {getIcon(toast.type)}

              <span className="truncate text-xs font-bold text-slate-900">
                {toast.message}
              </span>
            </div>

            <button
              onClick={() => onDismiss?.(toast.id)}
              aria-label="Dismiss notification"
              className="
                rounded-lg
                p-1
                text-slate-400
                transition-all
                duration-200
                hover:bg-slate-100
                hover:text-slate-700
              "
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;