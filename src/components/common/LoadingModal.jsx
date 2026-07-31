import React from "react";
import Modal from "./Modal";
import Spinner from "./Spinner";

function LoadingModal({
  isOpen = false,
  message = "Processing request, please wait...",
}) {
  return (
    <Modal isOpen={isOpen} onClose={() => {}} showHeader={false} maxWidth="max-w-xs">
      <div className="text-center py-6 px-3 space-y-3.5">
        <Spinner size="lg" className="mx-auto text-emerald-600" />
        <p className="text-xs font-bold text-slate-800 animate-pulse">{message}</p>
      </div>
    </Modal>
  );
}

export default LoadingModal;
