import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery } from "@apollo/client";
import {
  ADD_ADMIN_TO_ORGANISATION,
  GET_ORGANISATIONS,
} from "@/graphql/organisations";
import { getUser } from "@/graphql/users";
import useTranslationStore from "@/stores/LanguageStore";
import { toast } from "sonner";

type User = {
  id: string;
  name: string;
  organisations?: { id: string; name: string }[];
};

type AssignOrgToAdminModalProps = {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onSuccess: () => void;
};

// ============ CUSTOM SELECT COMPONENT ============
type SelectOption = {
  value: string;
  label: string;
};

type CustomSelectProps = {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  isRTL?: boolean;
  disabled?: boolean;
};

const CustomSelect = ({
  label,
  placeholder,
  options,
  value,
  onChange,
  isRTL,
  disabled,
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative group" ref={selectRef}>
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

      {/* Select Trigger */}
      <button
        type="button"
        onClick={() => {
          if (!disabled) {
            setIsOpen(!isOpen);
            setIsFocused(true);
          }
        }}
        disabled={disabled}
        className={`
          relative w-full flex items-center justify-between
          h-14 px-4 rounded-2xl
          bg-gradient-to-br from-gray-50 to-gray-100/50
          dark:from-[#252b3b] dark:to-[#1a1f2e]
          border-2 transition-all duration-300
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          ${isFocused
            ? "border-primary shadow-lg shadow-primary/10 dark:shadow-primary/5"
            : "border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          }
        `}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <span
          className={`
            text-sm font-medium
            ${selectedOption
              ? "text-gray-800 dark:text-white"
              : "text-gray-400 dark:text-gray-600"
            }
          `}
        >
          {selectedOption?.label || placeholder}
        </span>

        {/* Arrow */}
        <svg
          className={`
            w-4 h-4 text-gray-400
            transition-transform duration-300
            ${isOpen ? "rotate-180" : ""}
            ${isRTL ? "mr-auto ml-0" : "ml-auto mr-0"}
          `}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className={`
            absolute z-50 w-full mt-2
            bg-white dark:bg-[#252b3b]
            border border-gray-100 dark:border-gray-700
            rounded-2xl shadow-2xl shadow-black/10 dark:shadow-black/30
            overflow-hidden
            animate-in fade-in slide-in-from-top-2 duration-200
          `}
        >
          <div className="max-h-48 overflow-y-auto custom-scrollbar">
            {options.map((option, index) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`
                  w-full px-4 py-3 text-sm font-medium
                  text-gray-700 dark:text-gray-200
                  hover:bg-primary/10 hover:text-primary
                  transition-colors duration-150
                  ${isRTL ? "text-right" : "text-left"}
                  ${value === option.value ? "bg-primary/5 text-primary" : ""}
                  ${index !== options.length - 1
                    ? "border-b border-gray-50 dark:border-gray-700/50"
                    : ""
                  }
                `}
                dir={isRTL ? "rtl" : "ltr"}
              >
                <span className="flex items-center gap-2 justify-between">
                  {option.label}
                  {value === option.value && (
                    <svg
                      className="w-4 h-4 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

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

// ============ ICONS ============
const OrgIcon = () => (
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
      d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
    />
  </svg>
);

// ============ MAIN MODAL ============
const AssignOrgToAdminModal = ({
  isOpen,
  onClose,
  user,
  onSuccess,
}: AssignOrgToAdminModalProps) => {
  const [selectedOrgId, setSelectedOrgId] = useState<string>("");
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const { data: orgsData, loading: orgsLoading } = useQuery(GET_ORGANISATIONS);

  const [addAdminToOrg, { loading }] = useMutation(ADD_ADMIN_TO_ORGANISATION, {
    refetchQueries: [{ query: getUser, variables: { userId: user.id } }],
    onCompleted: () => {
      toast.success(getTranslation("admin_assigned_to_organisation"));
      setSelectedOrgId("");
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!selectedOrgId) {
      toast.error(getTranslation("select_organisation"));
      return;
    }

    addAdminToOrg({
      variables: {
        organisationId: selectedOrgId,
        adminId: user.id,
      },
    });
  };

  const handleClose = () => {
    setSelectedOrgId("");
    onClose();
  };

  // useEffect(() => {
  //   console.log(orgsData);
  // }, [orgsData]);
  // Filter out orgs user is already assigned to
  const existingOrgIds = user.organisations?.map((o) => o.id) || [];
  const availableOrgs =
    orgsData?.organisationsList?.items?.filter(
      (org: { id: string }) => !existingOrgIds.includes(org.id)
    ) || [];

  const orgOptions: SelectOption[] = availableOrgs.map(
    (org: { id: string; name: string }) => ({
      value: org.id,
      label: org.name,
    })
  );

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className={`
          relative w-full max-w-md
          bg-white dark:bg-[#1a1f2e]
          rounded-3xl shadow-2xl
          animate-in zoom-in-95 fade-in duration-300
        `}
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Header Gradient */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-primary/10 via-emerald-400/5 to-transparent pointer-events-none rounded-t-3xl" />

        {/* Close Button */}
        <button
          onClick={handleClose}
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
              <OrgIcon />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {getTranslation("assign_organisation")}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {getTranslation("assign_org_to_admin").replace(
                  "{name}",
                  user.name
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6">
          {orgsLoading ? (
            <div className="flex items-center justify-center py-8">
              <svg
                className="w-8 h-8 animate-spin text-primary"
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
            </div>
          ) : availableOrgs.length === 0 ? (
            <div className="py-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                  />
                </svg>
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                {getTranslation("no_available_organisations")}
              </p>
            </div>
          ) : (
            <CustomSelect
              label={getTranslation("select_organisation") || "Select Organisation"}
              placeholder={getTranslation("choose_organisation") || "Choose an organisation"}
              options={orgOptions}
              value={selectedOrgId}
              onChange={setSelectedOrgId}
              isRTL={isRTL}
            />
          )}
        </div>

        {/* Footer */}
        <div
          className={`
            relative px-8 py-5
            bg-gray-50/80 dark:bg-[#151923]
            border-t border-gray-100 dark:border-gray-800
            rounded-b-3xl
            flex gap-3
            ${isRTL ? "flex-row-reverse" : ""}
          `}
        >
          <button
            onClick={handleClose}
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
            disabled={loading || availableOrgs.length === 0 || !selectedOrgId}
            className="
              flex-1 h-12 rounded-xl
              bg-gradient-to-r from-primary to-emerald-400
              text-white font-semibold text-sm
              shadow-lg shadow-primary/30
              hover:shadow-xl hover:shadow-primary/40
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-200
              disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100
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
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
                {getTranslation("assign") || "Assign"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AssignOrgToAdminModal;
