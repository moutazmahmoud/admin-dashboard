import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useModalStore } from "@/store/useModalStore";
import { useTranslation } from "react-i18next";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: -20 },
  visible: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.95, y: 10 },
};

const GlobalModal: React.FC = () => {
  const { isOpen, type, title, content, confirmText, onConfirm, closeModal } =
    useModalStore();
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-[2px]"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={closeModal}
        >
          <motion.div
            className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-pop"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {title && <h2 className="text-[17px] font-semibold text-ink">{title}</h2>}
            <div className="mb-6 mt-1.5 text-[14px] text-ink-muted">{content}</div>
            <div className="flex justify-end gap-2">
              <button onClick={closeModal} className="btn-secondary">
                {t("common.cancel")}
              </button>

              {onConfirm && (
                <button
                  className={type === "logout" || type === "delete" ? "btn-ui bg-rose-600 text-white hover:bg-rose-700" : "btn-primary"}
                  onClick={() => {
                    onConfirm();
                    closeModal();
                  }}
                >
                  {confirmText}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalModal;
