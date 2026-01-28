import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";
import Chemistry from "@/assets/SelectCourse/SelectSubject/chemistry.svg";
import Physics from "@/assets/SelectCourse/SelectSubject/physics.svg";
import Biology from "@/assets/SelectCourse/SelectSubject/biology.svg";
import Geology from "@/assets/SelectCourse/SelectSubject/geology.svg";

// Icons
const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(
      "transition-transform duration-300",
      isOpen && "rotate-180"
    )}
  >
    <path
      d="M19.92 8.95L13.4 15.47C12.63 16.24 11.37 16.24 10.6 15.47L4.08 8.95"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClearIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18 6L6 18M6 6L18 18"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type SubjectOption = {
  value: string;
  label: string;
  image: string;
};

const SUBJECTS: SubjectOption[] = [
  { value: "chemistry", label: "chemistry", image: Chemistry },
  { value: "physics", label: "physics", image: Physics },
  { value: "biology", label: "biology", image: Biology },
  { value: "geology", label: "geology", image: Geology },
];

type SubjectSelectProps = {
  selectedSubject: SubjectOption | null;
  onSelect: (subject: SubjectOption | null) => void;
  className?: string;
};

const SubjectSelect = ({
  selectedSubject,
  onSelect,
  className,
}: SubjectSelectProps) => {
  const { getTranslation, language } = useTranslationStore();
  const isRTL = language === "ar";
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (subject: SubjectOption) => {
    onSelect(subject);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(null);
  };

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      <label
        className={cn(
          "block text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5 md:mb-2",
          isRTL ? "mr-1" : "ml-1"
        )}
      >
        {getTranslation("course")}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full h-12 md:h-14 px-3 md:px-4 rounded-lg md:rounded-xl",
          "flex items-center justify-between gap-2 md:gap-3",
          "transition-all duration-300",
          selectedSubject
            ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-lg shadow-primary/25"
            : "bg-gray-100/80 dark:bg-white/5 text-gray-600 dark:text-gray-300",
          "border",
          selectedSubject
            ? "border-transparent"
            : "border-gray-200/50 dark:border-gray-700/50",
          "hover:shadow-md",
          isOpen && "ring-2 ring-primary/30"
        )}
      >
        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
          {selectedSubject ? (
            <img
              src={selectedSubject.image}
              alt={selectedSubject.label}
              className="w-6 h-6 md:w-8 md:h-8 flex-shrink-0"
            />
          ) : (
            <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3 h-3 md:w-4 md:h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 16.74V4.67C22 3.47 21.02 2.58 19.83 2.68H19.77C17.67 2.86 14.48 3.93 12.7 5.05L12.53 5.16C12.24 5.34 11.76 5.34 11.47 5.16L11.22 5.01C9.44 3.9 6.26 2.84 4.16 2.67C2.97 2.57 2 3.47 2 4.66V16.74C2 17.7 2.78 18.6 3.74 18.72L4.03 18.76C6.2 19.05 9.55 20.15 11.47 21.2L11.51 21.22C11.78 21.37 12.21 21.37 12.47 21.22C14.39 20.16 17.75 19.05 19.93 18.76L20.26 18.72C21.22 18.6 22 17.7 22 16.74Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 5.49V20.49"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
          <span className="truncate font-medium text-sm">
            {selectedSubject
              ? getTranslation(selectedSubject.label)
              : getTranslation("choose_subject")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {selectedSubject && (
            <button
              onClick={handleClear}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              <ClearIcon />
            </button>
          )}
          <ChevronDownIcon isOpen={isOpen} />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={cn(
            "absolute z-50 w-full mt-2",
            "bg-white dark:bg-[#1e2330]",
            "rounded-xl shadow-xl",
            "border border-gray-200/50 dark:border-gray-700/50",
            "overflow-hidden p-2",
            "animate-in fade-in slide-in-from-top-2 duration-200"
          )}
          style={{ direction: isRTL ? "rtl" : "ltr" }}
        >
          {SUBJECTS.map((subject) => (
            <button
              key={subject.value}
              onClick={() => handleSelect(subject)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-lg",
                "transition-all duration-200",
                selectedSubject?.value === subject.value
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-gray-100 dark:hover:bg-white/5 text-gray-700 dark:text-gray-200"
              )}
            >
              <img
                src={subject.image}
                alt={subject.label}
                className="w-10 h-10"
              />
              <span className="font-semibold">
                {getTranslation(subject.label)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubjectSelect;
