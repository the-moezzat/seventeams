import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQuery } from "@apollo/client";
import { toast } from "sonner";
import { getStudent, updateStudent, getStudents } from "@/graphql/students";
import { GetStudents } from "@/graphql/reports";
import { getSchools } from "@/graphql/School";
import useTranslationStore from "@/stores/LanguageStore";
import { useThemeStore } from "@/stores/ThemeStore";

type UpdateStudentModalProps = {
  isOpen: boolean;
  onClose: () => void;
  studentId: string | null;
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

// ============ CUSTOM SELECT COMPONENT ============
type SelectOption = {
  key: string;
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
  const selectedOption = options.find((opt) => opt.key === value);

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
          ${
            isFocused
              ? "border-primary shadow-lg shadow-primary/10 dark:shadow-primary/5"
              : "border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          }
        `}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <span
          className={`
            text-sm font-medium
            ${
              selectedOption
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
                key={option.key}
                type="button"
                onClick={() => {
                  onChange(option.key);
                  setIsOpen(false);
                }}
                className={`
                  w-full px-4 py-3 text-sm font-medium
                  text-gray-700 dark:text-gray-200
                  hover:bg-primary/10 hover:text-primary
                  transition-colors duration-150
                  ${isRTL ? "text-right" : "text-left"}
                  ${value === option.key ? "bg-primary/5 text-primary" : ""}
                  ${
                    index !== options.length - 1
                      ? "border-b border-gray-50 dark:border-gray-700/50"
                      : ""
                  }
                `}
                dir={isRTL ? "rtl" : "ltr"}
              >
                <span className="flex items-center gap-2">
                  {value === option.key && (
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
                  {option.label}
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

const IdIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z"
    />
  </svg>
);

const LockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
    />
  </svg>
);

// ============ MAIN MODAL ============
const gradeOptions = [
  { key: "High", label: "High School" },
  { key: "Middle", label: "Middle School" },
  { key: "Primary", label: "Primary School" },
];

const primaryClassOptions = [
  { key: "first", label: "First Grade" },
  { key: "second", label: "Second Grade" },
  { key: "third", label: "Third Grade" },
  { key: "fourth", label: "Fourth Grade" },
  { key: "fifth", label: "Fifth Grade" },
  { key: "sixth", label: "Sixth Grade" },
];

const secondaryClassOptions = [
  { key: "first", label: "First Grade" },
  { key: "second", label: "Second Grade" },
  { key: "third", label: "Third Grade" },
];

const classAlphaOptions = [
  { key: "A", label: "Section A" },
  { key: "B", label: "Section B" },
  { key: "C", label: "Section C" },
  { key: "D", label: "Section D" },
  { key: "E", label: "Section E" },
];

const UpdateStudentModal = ({
  isOpen,
  onClose,
  studentId,
  onSuccess,
}: UpdateStudentModalProps) => {
  const { language, getTranslation } = useTranslationStore();
  const { dark } = useThemeStore();
  const isRTL = language === "ar";

  const [name, setName] = useState("");
  const [facilityId, setFacilityId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedClassAlpha, setSelectedClassAlpha] = useState("");

  const { data: schoolsData } = useQuery(getSchools);
  const { data: studentData, loading: studentLoading } = useQuery(getStudent, {
    variables: { studentId },
    skip: !studentId,
  });

  const [updateStudentMutation, { loading }] = useMutation(updateStudent, {
    refetchQueries: [
      { query: getStudents },
      { query: GetStudents },
      { query: getStudent, variables: { studentId } },
    ],
    onCompleted: () => {
      toast.success(
        getTranslation("student_updated_success") ||
          "Student updated successfully"
      );
      onClose();
      onSuccess?.();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // Load student data when modal opens
  useEffect(() => {
    if (studentData?.student) {
      const student = studentData.student;
      setName(student.name || "");
      setFacilityId(student.facilityId || "");
      setSelectedSchool(student.team?.school?.schoolId || "");
      setSelectedTeam(student.team?.name || "");
      setSelectedClass(student.class?.number || "");
      setSelectedClassAlpha(student.classalpha || "");
      setPassword("");
      setConfirmPassword("");
    }
  }, [studentData]);

  // Reset when modal closes
  useEffect(() => {
    if (!isOpen) {
      setPassword("");
      setConfirmPassword("");
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (
      !name ||
      !facilityId ||
      !selectedSchool ||
      !selectedTeam ||
      !selectedClass ||
      !selectedClassAlpha
    ) {
      return toast.error(
        getTranslation("please_fill_all_fields") || "Please fill all fields"
      );
    }
    if (password && password !== confirmPassword) {
      return toast.error(
        getTranslation("passwords_do_not_match") || "Passwords do not match"
      );
    }

    await updateStudentMutation({
      variables: {
        updateStudentId: studentId,
        data: {
          name,
          facilityId,
          schoolId: selectedSchool,
          teamName: selectedTeam,
          classNumber: selectedClass,
          classalpha: selectedClassAlpha,
          ...(password && { password }),
        },
        // image: null,
        // removeImage: false,
      },
    });
  };

  const schools =
    schoolsData?.admin?.schools?.map((s: any) => ({
      key: s.schoolId,
      label: s.name,
    })) || [];

  const classOptions =
    selectedTeam === "Primary" ? primaryClassOptions : secondaryClassOptions;

  // Localized options
  const localizedGradeOptions = gradeOptions.map((opt) => ({
    ...opt,
    label: getTranslation(opt.key.toLowerCase() + "_school") || opt.label,
  }));

  const localizedClassOptions = classOptions.map((opt) => ({
    ...opt,
    label: getTranslation(opt.key + "_grade") || opt.label,
  }));

  const localizedAlphaOptions = classAlphaOptions.map((opt) => ({
    ...opt,
    label: getTranslation("section")
      ? `${getTranslation("section")} ${opt.key}`
      : opt.label,
  }));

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
                {getTranslation("edit_student") || "Edit Student"}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                {getTranslation("update_student_details") ||
                  "Update student information"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6 overflow-y-auto max-h-[calc(90vh-220px)] custom-scrollbar">
          {studentLoading ? (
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
                label={getTranslation("student_name") || "Student Name"}
                placeholder={
                  getTranslation("enter_student_name") || "Enter full name"
                }
                value={name}
                onChange={setName}
                icon={<UserIcon />}
                isRTL={isRTL}
              />

              {/* ID */}
              <CustomInput
                label={getTranslation("student_id") || "Student ID"}
                placeholder={
                  getTranslation("enter_student_id") || "Enter student ID"
                }
                value={facilityId}
                onChange={setFacilityId}
                icon={<IdIcon />}
                isRTL={isRTL}
              />

              {/* School */}
              <CustomSelect
                label={getTranslation("school") || "School"}
                placeholder={getTranslation("choose_school") || "Select school"}
                options={schools}
                value={selectedSchool}
                onChange={setSelectedSchool}
                isRTL={isRTL}
              />

              {/* Grade */}
              <CustomSelect
                label={getTranslation("grade") || "Grade Level"}
                placeholder={getTranslation("choose_grade") || "Select grade"}
                options={localizedGradeOptions}
                value={selectedTeam}
                onChange={(v) => {
                  setSelectedTeam(v);
                  setSelectedClass("");
                }}
                isRTL={isRTL}
              />

              {/* Class */}
              <CustomSelect
                label={getTranslation("class") || "Class"}
                placeholder={getTranslation("choose_class") || "Select class"}
                options={localizedClassOptions}
                value={selectedClass}
                onChange={setSelectedClass}
                disabled={!selectedTeam}
                isRTL={isRTL}
              />

              {/* Section */}
              <CustomSelect
                label={getTranslation("section") || "Section"}
                placeholder={
                  getTranslation("choose_section") || "Select section"
                }
                options={localizedAlphaOptions}
                value={selectedClassAlpha}
                onChange={setSelectedClassAlpha}
                isRTL={isRTL}
              />

              {/* Password Note */}
              <div className="md:col-span-2 flex items-center gap-2 px-4 py-3 rounded-xl bg-primary/5 border border-primary/10">
                <svg
                  className="w-5 h-5 text-primary flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
                  />
                </svg>
                <span className="text-xs text-primary dark:text-primary/40">
                  {getTranslation("leave_password_empty") ||
                    "Leave password empty to keep current password"}
                </span>
              </div>

              {/* Password */}
              <CustomInput
                label={getTranslation("new_password") || "New Password"}
                placeholder={
                  getTranslation("enter_new_password") ||
                  "Enter new password (optional)"
                }
                value={password}
                onChange={setPassword}
                type="password"
                // icon={<LockIcon />}
                showPasswordToggle
                isRTL={isRTL}
              />

              {/* Confirm Password */}
              <CustomInput
                label={
                  getTranslation("confirm_new_password") || "Confirm Password"
                }
                placeholder={
                  getTranslation("confirm_new_password_placeholder") ||
                  "Confirm new password"
                }
                value={confirmPassword}
                onChange={setConfirmPassword}
                type="password"
                // icon={<LockIcon />}
                showPasswordToggle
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
            disabled={loading || studentLoading}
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

export default UpdateStudentModal;
