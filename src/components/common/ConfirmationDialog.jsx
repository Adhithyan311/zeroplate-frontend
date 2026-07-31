import React from "react";
import Modal from "./Modal";
import Button from "./Button";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";

function ConfirmationDialog({
  isOpen = false,
  onClose,
  onConfirm,
  title = "Confirm Action",
  message = "Are you sure you want to proceed with this operation?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "warning", // 'warning' | 'danger' | 'info'
  isLoading = false,
}) {
  const getIcon = () => {
    if (variant === "danger") return <AlertCircle className="w-8 h-8 text-rose-600" />;
    if (variant === "info") return <Info className="w-8 h-8 text-sky-600" />;
    return <AlertTriangle className="w-8 h-8 text-amber-600" />;
  };

  const getBgColor = () => {
    if (variant === "danger") return "bg-rose-50 border-rose-200";
    if (variant === "info") return "bg-sky-50 border-sky-200";
    return "bg-amber-50 border-amber-200";
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-md">
      <div className="space-y-4 pt-1">
        <div className={`p-4 rounded-2xl border flex items-start gap-3.5 ${getBgColor()}`}>
          <div className="shrink-0">{getIcon()}</div>
          <p className="text-xs text-slate-700 font-medium leading-relaxed mt-1">{message}</p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <Button variant="outline" size="sm" onClick={onClose} disabled={isLoading} className="text-xs font-bold">
            {cancelText}
          </Button>

          <Button
            variant={variant === "danger" ? "danger" : "primary"}
            size="sm"
            onClick={onConfirm}
            isLoading={isLoading}
            className="text-xs font-bold"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default ConfirmationDialog;
