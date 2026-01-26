import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery } from "@apollo/client";
import { toast } from "sonner";
import { CreateUser, GetUsers } from "@/graphql/users";
import { getRoles } from "@/graphql/role";
import useTranslationStore from "@/stores/LanguageStore";
import { useThemeStore } from "@/stores/ThemeStore";

type CreateAdminModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

// ============ CUSTOM INPUT COMPONENT ============
type CustomInputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "password" | "email";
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
          ${isFocused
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
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);

const EmailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  </svg>
);

// ============ IMAGE UPLOAD COMPONENT ============
type ImageUploadProps = {
  selectedImage: string | null;
  onImageChange: (file: File | null, preview: string | null) => void;
  isRTL?: boolean;
};

const ImageUpload = ({ selectedImage, onImageChange, isRTL }: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const { getTranslation } = useTranslationStore();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="
          w-24 h-24 rounded-full
          bg-gradient-to-br from-gray-100 to-gray-200
          dark:from-[#252b3b] dark:to-[#1a1f2e]
          border-2 border-dashed border-gray-300 dark:border-gray-600
          hover:border-primary dark:hover:border-primary
          flex items-center justify-center
          cursor-pointer
          transition-all duration-300
          overflow-hidden
        "
      >
        {selectedImage ? (
          <img
            src={selectedImage}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            className="w-8 h-8 text-gray-400 dark:text-gray-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
            />
          </svg>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="text-xs text-primary hover:text-primary/80 font-medium transition-colors"
      >
        {getTranslation("upload_photo") || "Upload Photo"}
      </button>
    </div>
  );
};

// ============ MAIN MODAL ============
const CreateAdminModal = ({
  isOpen,
  onClose,
  onSuccess,
}: CreateAdminModalProps) => {
  const { language, getTranslation } = useTranslationStore();
  const { dark } = useThemeStore();
  const isRTL = language === "ar";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const { loading: loadingRoles, data: rolesData } = useQuery(getRoles);

  const [createUser, { loading }] = useMutation(CreateUser, {
    refetchQueries: [{ query: GetUsers }],
    onCompleted: () => {
      toast.success(getTranslation("adminCreated") || "Admin created successfully");
      resetForm();
      onClose();
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setSelectedRole("");
    setSelectedImage(null);
    setSelectedFile(null);
  };

  const handleSubmit = async () => {
    if (!name || !email || !password || !confirmPassword || !selectedRole) {
      return toast.error(
        getTranslation("fillAllFields") || "Please fill all fields"
      );
    }
    if (password !== confirmPassword) {
      return toast.error(
        getTranslation("passwordMismatch") || "Passwords do not match"
      );
    }
    if (email.includes("admin")) {
      return toast.error(
        getTranslation("adminEmailNotAllowed") || "Email cannot contain 'admin'"
      );
    }
    if (password.length < 6) {
      return toast.error(
        getTranslation("passwordTooShort") || "Password must be at least 6 characters"
      );
    }
    const EmailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!EmailRegex.test(email)) {
      return toast.error(
        getTranslation("enterValidEmail") || "Please enter a valid email"
      );
    }

    await createUser({
      variables: {
        data: {
          name,
          email,
          hashedPassword: password,
          roleId: selectedRole,
        },
        image: selectedFile || null,
      },
    });
  };

  const roleOptions: SelectOption[] =
    rolesData?.admin?.roles?.map((role: { id: string; name: string }) => ({
      value: role.id,
      label: role.name,
    })) || [];

  const handleImageChange = (file: File | null, preview: string | null) => {
    setSelectedFile(file);
    setSelectedImage(preview);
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
        {/* Header Gradient */}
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
                  d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {getTranslation("addNewAdminButton") || "Add New Admin"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {getTranslation("fill_admin_details") ||
                  "Enter the admin information below"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6 overflow-y-auto max-h-[calc(90vh-220px)] custom-scrollbar">
          {/* Image Upload */}
          {/* <div className="mb-6">
            <ImageUpload
              selectedImage={selectedImage}
              onImageChange={handleImageChange}
              isRTL={isRTL}
            />
          </div> */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <CustomInput
              label={getTranslation("name") || "Name"}
              placeholder={getTranslation("enterName") || "Enter full name"}
              value={name}
              onChange={setName}
              icon={<UserIcon />}
              isRTL={isRTL}
            />

            {/* Email */}
            <CustomInput
              label={getTranslation("email") || "Email"}
              placeholder={getTranslation("enterEmail") || "Enter email address"}
              value={email}
              onChange={setEmail}
              type="email"
              icon={<EmailIcon />}
              isRTL={isRTL}
            />

            {/* Role */}
            <div className="md:col-span-2">
              <CustomSelect
                label={getTranslation("roleName") || "Role"}
                placeholder={getTranslation("choose_role") || "Select a role"}
                options={roleOptions}
                value={selectedRole}
                onChange={setSelectedRole}
                isRTL={isRTL}
                disabled={loadingRoles}
              />
            </div>

            {/* Password */}
            <CustomInput
              label={getTranslation("enterPassword") || "Password"}
              placeholder={getTranslation("enterPassword") || "Create password"}
              value={password}
              onChange={setPassword}
              type="password"
              showPasswordToggle
              isRTL={isRTL}
            />

            {/* Confirm Password */}
            <CustomInput
              label={getTranslation("confirmPasswordHere") || "Confirm Password"}
              placeholder={
                getTranslation("confirmPasswordHere") || "Confirm password"
              }
              value={confirmPassword}
              onChange={setConfirmPassword}
              type="password"
              showPasswordToggle
              isRTL={isRTL}
            />
          </div>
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
            disabled={loading || loadingRoles}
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
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
                {getTranslation("addNewAdminButton") || "Add Admin"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default CreateAdminModal;
