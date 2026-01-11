import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery } from "@apollo/client";
import { toast } from "sonner";
import { getSchool, updateSchool, getSchools } from "@/graphql/School";
import useTranslationStore from "@/stores/LanguageStore";
import { useThemeStore } from "@/stores/ThemeStore";
import { FaSchool } from "react-icons/fa";

type School = {
  schoolId: string;
  name: string;
  uniqueId: string;
};
type UpdateSchoolModalProps = {
  isOpen: boolean;
  onClose: () => void;
  school: School | null;
  onSuccess?: () => void;
};

// ============ CUSTOM INPUT COMPONENT ============
type CustomInputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "password";
  icon?: React.ReactNode;
  showPasswordToggle?: boolean;
  isRTL?: boolean;
};

const CustomInput = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  icon,
  showPasswordToggle,
  isRTL,
}: CustomInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className="relative group">
      {/* Label */}
      <label
        className={`
          block text-xs font-semibold mb-2
          text-gray-500 dark:text-gray-400
          group-focus-within:text-primary
          transition-colors duration-200
          ${isRTL ? "text-right" : "text-left"}
        `}
      >
        {label}
      </label>

      {/* Input Container */}
      <div
        className={`
          relative flex items-center
          h-14 px-4 rounded-2xl
          bg-gradient-to-br from-gray-50 to-gray-100/50
          dark:from-[#252b3b] dark:to-[#1a1f2e]
          border-2 transition-all duration-300
          ${
            isFocused
              ? "border-primary shadow-lg shadow-primary/10 dark:shadow-primary/5"
              : "border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          }
        `}
      >
        {/* Icon */}
        {icon && (
          <span
            className={`
            flex-shrink-0 w-5 h-5
            text-gray-400 dark:text-gray-500
            group-focus-within:text-primary
            transition-colors duration-200
            ${isRTL ? "ml-3 order-last" : "mr-3"}
          `}
          >
            {icon}
          </span>
        )}

        {/* Input */}
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            flex-1 bg-transparent outline-none
            text-sm font-medium
            text-gray-800 dark:text-white
            placeholder:text-gray-400 dark:placeholder:text-gray-600
            ${isRTL ? "text-right" : "text-left"}
          `}
          dir={isRTL ? "rtl" : "ltr"}
        />

        {/* Password Toggle */}
        {showPasswordToggle && type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`
              flex-shrink-0
              text-gray-400 hover:text-primary
              transition-colors duration-200
              ${isRTL ? "mr-3" : "ml-3"}
            `}
          >
            {showPassword ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>

      {/* Focus ring effect */}
      <div
        className={`
          absolute -inset-0.5 rounded-2xl -z-10
          bg-gradient-to-r from-primary/20 to-emerald-400/20
          opacity-0 blur transition-opacity duration-300
          ${isFocused ? "opacity-100" : ""}
        `}
        style={{ top: "24px" }}
      />
    </div>
  );
};

const UpdateSchoolModal = ({
  isOpen,
  onClose,
  school,
  onSuccess,
}: UpdateSchoolModalProps) => {
  const { language, getTranslation } = useTranslationStore();
  const { dark } = useThemeStore();
  const isRTL = language === "ar";

  const [name, setName] = useState("");

  const { data: schoolData, loading: schoolLoading } = useQuery(getSchool, {
    onCompleted: (data) => {
      setName(data.school.name || "");
    },
    variables: { schoolId: school?.schoolId },
    skip: !school?.schoolId,
  });

  const [updateSchoolMutation, { loading }] = useMutation(updateSchool, {
    refetchQueries: [
      { query: getSchools },
      { query: getSchool, variables: { schoolId: school?.schoolId } },
    ],
    onCompleted: () => {
      toast.success(
        getTranslation("school_updated_success") ||
          "School updated successfully"
      );
      onClose();
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // Reset when modal closes
  useEffect(() => {
    if (!isOpen) {
      setName("");
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!name) {
      return toast.error(
        getTranslation("please_fill_all_fields") || "Please fill all fields"
      );
    }

    await updateSchoolMutation({
      variables: {
        schoolId: school?.schoolId,
        data: {
          name,
        },
      },
    });
  };

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className={`
          relative w-full max-w-2xl max-h-[90vh]
          bg-white dark:bg-[#1a1f2e]
          rounded-3xl shadow-2xl
          overflow-hidden
          animate-in zoom-in-95 fade-in duration-300
        `}
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Header Gradient - Blue theme for edit */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-primary/10 via-emerald-400/5 to-transparent pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`
            absolute top-4 z-10 w-10 h-10
            flex items-center justify-center
            rounded-xl bg-gray-100/80 dark:bg-gray-800/80
            text-gray-500 hover:text-gray-700 dark:hover:text-white
            hover:bg-gray-200 dark:hover:bg-gray-700
            transition-all duration-200
            ${isRTL ? "left-4" : "right-4"}
          `}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header */}
        <div className="relative px-8 pt-8 pb-4">
          <div className="flex items-center gap-4">
            <div
              className="
              w-14 h-14 rounded-2xl
              bg-gradient-to-br from-primary to-emerald-400
              flex items-center justify-center
              shadow-lg shadow-primary/30
            "
            >
              <svg
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getTranslation("edit_school") || "Edit School"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {getTranslation("update_school_details") ||
                  "Update school information"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6 overflow-y-auto max-h-[calc(90vh-220px)] custom-scrollbar">
          {schoolLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                {getTranslation("loading") || "Loading..."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Name */}
              <CustomInput
                label={getTranslation("school_name") || "School Name"}
                placeholder={
                  getTranslation("enter_school_name") || "Enter school name"
                }
                value={name || ""}
                onChange={(value) => setName(value)}
                icon={<FaSchool />}
                isRTL={isRTL}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className={`
            relative px-8 py-5
            bg-gray-50/80 dark:bg-[#151923]
            border-t border-gray-100 dark:border-gray-800
            flex gap-3
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <button
            onClick={onClose}
            className="
              flex-1 h-12 rounded-xl
              bg-gray-100 dark:bg-gray-800
              text-gray-600 dark:text-gray-300
              font-semibold text-sm
              hover:bg-gray-200 dark:hover:bg-gray-700
              transition-all duration-200
            "
          >
            {getTranslation("cancel") || "Cancel"}
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading || schoolLoading}
            className="
              flex-1 h-12 rounded-xl
              bg-gradient-to-r from-primary to-emerald-400
              text-white font-semibold text-sm
              shadow-lg shadow-primary/30
              hover:shadow-xl hover:shadow-primary/40
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed
              flex items-center justify-center gap-2
            "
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
              <>
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {getTranslation("save_changes") || "Save Changes"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default UpdateSchoolModal;
