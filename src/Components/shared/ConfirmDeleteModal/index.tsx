import { createPortal } from "react-dom";
import useTranslationStore from "@/stores/LanguageStore";

type ConfirmDeleteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  itemName?: string;
  loading?: boolean;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "warning";
};

const WarningIcon = () => (
  <svg
    className="w-8 h-8"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
    />
  </svg>
);

const TrashIcon = () => (
  <svg
    className="w-8 h-8"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
    />
  </svg>
);

export function ConfirmDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  itemName,
  loading = false,
  confirmText,
  cancelText,
  variant = "danger",
}: ConfirmDeleteModalProps) {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  if (!isOpen) return null;

  const defaultTitle =
    variant === "danger"
      ? getTranslation("confirm_delete") || "Confirm Delete"
      : getTranslation("confirm_action") || "Confirm Action";

  const defaultMessage = itemName
    ? (getTranslation("confirm_delete_message") || "Are you sure you want to delete {name}?").replace("{name}", itemName)
    : getTranslation("confirm_delete_generic") || "Are you sure you want to delete this item?";

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && !loading && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className={`
          relative w-full max-w-md
          bg-white dark:bg-[#1a1f2e]
          rounded-3xl shadow-2xl
          overflow-hidden
          animate-in zoom-in-95 fade-in duration-300
        `}
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Content */}
        <div className="p-6 text-center">
          {/* Icon */}
          <div
            className={`
              w-16 h-16 mx-auto mb-4 rounded-full
              flex items-center justify-center
              ${
                variant === "danger"
                  ? "bg-red-100 dark:bg-red-900/30 text-red-500"
                  : "bg-amber-100 dark:bg-amber-900/30 text-amber-500"
              }
            `}
          >
            {variant === "danger" ? <TrashIcon /> : <WarningIcon />}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {title || defaultTitle}
          </h3>

          {/* Message */}
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            {message || defaultMessage}
          </p>

          {/* Actions */}
          <div className={`flex gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            <button
              onClick={onClose}
              disabled={loading}
              className="
                flex-1 h-12 rounded-xl
                bg-gray-100 dark:bg-gray-800
                text-gray-600 dark:text-gray-300
                font-semibold text-sm
                hover:bg-gray-200 dark:hover:bg-gray-700
                transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {cancelText || getTranslation("cancel") || "Cancel"}
            </button>

            <button
              onClick={onConfirm}
              disabled={loading}
              className={`
                flex-1 h-12 rounded-xl
                text-white font-semibold text-sm
                shadow-lg
                hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-200
                disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2
                ${
                  variant === "danger"
                    ? "bg-gradient-to-r from-red-500 to-red-600 shadow-red-500/30 hover:shadow-red-500/40"
                    : "bg-gradient-to-r from-amber-500 to-amber-600 shadow-amber-500/30 hover:shadow-amber-500/40"
                }
              `}
            >
              {loading ? (
                <svg
                  className="w-5 h-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              ) : (
                confirmText ||
                getTranslation("delete") ||
                "Delete"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

export default ConfirmDeleteModal;

