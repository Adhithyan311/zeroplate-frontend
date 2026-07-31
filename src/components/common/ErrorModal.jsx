import React from "react";
import Modal from "./Modal";
import Button from "./Button";
import { AlertOctagon, RefreshCw } from "lucide-react";

function ErrorModal({
  isOpen = false,
  onClose,
  onRetry,
  title = "Something went wrong",
  message = "An error occurred while processing your request. Please try again.",
  retryText = "Try Again",
  closeText = "Close",
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} showHeader={false} maxWidth="max-w-md">
      <div className="text-center py-4 px-2 space-y-4">
        <div className="w-16 h-16 rounded-full bg-rose-100 border-4 border-rose-50 text-rose-600 flex items-center justify-center mx-auto shadow-xs">
          <AlertOctagon className="w-9 h-9 stroke-[2.2]" />
        </div>

        <div>
          <h3 className="text-xl font-black text-slate-900 leading-tight">{title}</h3>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-xs mx-auto leading-relaxed">
            {message}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5 pt-2">
          <Button variant="outline" size="sm" onClick={onClose} className="w-full text-xs font-bold">
            {closeText}
          </Button>

          {onRetry && (
            <Button
              variant="danger"
              size="sm"
              icon={RefreshCw}
              onClick={onRetry}
              className="w-full text-xs font-bold"
            >
              {retryText}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ErrorModal;
