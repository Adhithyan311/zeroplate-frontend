import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

function ReusableDrawer({
  isOpen = false,
  onClose,
  title = "Details",
  subtitle,
  children,
  footer,
  maxWidth = "max-w-md",
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 260 }}
            className={`fixed top-0 right-0 bottom-0 w-full ${maxWidth} bg-white z-50 shadow-2xl flex flex-col justify-between border-l border-slate-200`}
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-slate-50/50">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 leading-tight">{title}</h3>
                {subtitle && <p className="text-xs text-slate-500 font-medium mt-0.5">{subtitle}</p>}
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body Scroll View */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">{children}</div>

            {/* Drawer Footer if provided */}
            {footer && (
              <div className="p-4 px-5 border-t border-slate-100 bg-slate-50/50 shrink-0">
                {footer}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default ReusableDrawer;
