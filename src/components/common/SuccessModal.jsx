import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import Modal from "./Modal";
import Button from "./Button";

function SuccessModal({
  isOpen = false,
  onClose,
  title = "Success!",
  message = "Operation completed successfully.",
  buttonText = "Continue",
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      showHeader={false}
      maxWidth="max-w-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="py-4 px-2 text-center space-y-4"
      >
        {/* Success Icon */}
        <div
          className="
            mx-auto
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            border-4
            border-emerald-50
            bg-emerald-100
            text-emerald-600
            shadow-sm
            ring-1
            ring-emerald-100
          "
        >
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>

        {/* Content */}
        <div>
          <h3
            className="
              text-xl
              font-black
              leading-tight
              tracking-tight
              text-slate-900
            "
          >
            {title}
          </h3>

          <p
            className="
              mx-auto
              mt-1
              max-w-xs
              text-xs
              font-medium
              leading-relaxed
              text-slate-500
            "
          >
            {message}
          </p>
        </div>

        {/* Action */}
        <Button
          variant="primary"
          size="md"
          onClick={onClose}
          className="
            w-full
            bg-emerald-600
            font-bold
            text-xs
            shadow-sm
            hover:bg-emerald-700
            hover:shadow-md
            transition-all
            duration-200
          "
        >
          {buttonText}
        </Button>
      </motion.div>
    </Modal>
  );
}

export default SuccessModal;