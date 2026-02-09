import { useState, useEffect, useRef } from "react";
import { useQuery } from "@apollo/client";
import { GET_SCHOOLS_PAGINATED } from "@/graphql/School";
import { GET_STAGES } from "@/graphql/EducationalStructure";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";

// Icons
const ChevronDownIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("transition-transform duration-300", isOpen && "rotate-180")}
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
    width="14"
    height="14"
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

const LoadingSpinner = () => (
  <div className="flex justify-center py-3">
    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

export type FilterOption = {
  id: string;
  name: string;
};

type FilterSelectProps = {
  label: string;
  placeholder: string;
  selectedOption: FilterOption | null;
  onSelect: (option: FilterOption | null) => void;
  options: FilterOption[];
  loading?: boolean;
  disabled?: boolean;
  className?: string;
};

// Generic FilterSelect component
const FilterSelect = ({
  label,
  placeholder,
  selectedOption,
  onSelect,
  options,
  loading = false,
  disabled = false,
  className,
}: FilterSelectProps) => {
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

  const handleSelect = (option: FilterOption) => {
    onSelect(option);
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
          isRTL ? "mr-1" : "ml-1",
        )}
      >
        {getTranslation(label)}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          "w-full h-10 md:h-11 px-3 rounded-lg",
          "flex items-center justify-between gap-2",
          "transition-all duration-300 text-sm",
          selectedOption
            ? "bg-primary/10 text-primary dark:bg-primary/20 border-primary/30"
            : "bg-gray-100/80 dark:bg-white/5 text-gray-600 dark:text-gray-300",
          "border",
          selectedOption
            ? "border-primary/30"
            : "border-gray-200/50 dark:border-gray-700/50",
          "hover:shadow-sm",
          disabled && "opacity-50 cursor-not-allowed",
          isOpen && "ring-2 ring-primary/30",
        )}
      >
        <span className="truncate font-medium">
          {selectedOption
            ? getTranslation(selectedOption.name) || selectedOption.name
            : getTranslation(placeholder)}
        </span>
        <div className="flex items-center gap-1">
          {selectedOption && !disabled && (
            <button
              onClick={handleClear}
              className="p-0.5 rounded-full hover:bg-gray-200/50 dark:hover:bg-white/10 transition-colors"
            >
              <ClearIcon />
            </button>
          )}
          <ChevronDownIcon isOpen={isOpen} />
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && !disabled && (
        <div
          className={cn(
            "absolute z-50 w-full mt-1",
            "bg-white dark:bg-[#1e2330]",
            "rounded-lg shadow-lg",
            "border border-gray-200/50 dark:border-gray-700/50",
            "overflow-hidden",
            "animate-in fade-in slide-in-from-top-2 duration-200",
          )}
          style={{ direction: isRTL ? "rtl" : "ltr" }}
        >
          <div className="max-h-48 overflow-y-auto p-1.5">
            {loading ? (
              <LoadingSpinner />
            ) : options.length === 0 ? (
              <div className="py-4 text-center text-gray-400 text-sm">
                {getTranslation("no_data_found")}
              </div>
            ) : (
              options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSelect(option)}
                  className={cn(
                    "w-full flex items-center gap-2 px-3 py-2 rounded-md",
                    "transition-all duration-200 text-sm",
                    selectedOption?.id === option.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "hover:bg-gray-100 dark:hover:bg-white/5 text-gray-700 dark:text-gray-200",
                  )}
                >
                  {getTranslation(option.name) || option.name}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Stage type with grades
type StageWithGrades = {
  id: string;
  name: string;
  grades: FilterOption[];
};

// School Filter Hook & Component
export const useSchoolsFilter = () => {
  const { data, loading } = useQuery(GET_SCHOOLS_PAGINATED, {
    variables: { skip: 0, take: 100 },
    fetchPolicy: "cache-and-network",
  });

  const schools: FilterOption[] =
    data?.schools?.items?.map((s: any) => ({
      id: s.schoolId,
      name: s.name,
    })) || [];

  return { schools, loading };
};

// Stage Filter Hook - also returns grades per stage
export const useStagesFilter = () => {
  const { data, loading } = useQuery(GET_STAGES, {
    variables: { skip: 0, take: 100 },
    fetchPolicy: "cache-and-network",
  });

  const stagesWithGrades: StageWithGrades[] =
    data?.stages?.items?.map((s: any) => ({
      id: s.id,
      name: s.name,
      grades:
        s.grades?.map((g: any) => ({
          id: g.id,
          name: g.name,
        })) || [],
    })) || [];

  const stages: FilterOption[] = stagesWithGrades.map(({ id, name }) => ({
    id,
    name,
  }));

  return { stages, stagesWithGrades, loading };
};

// Grades Filter Hook (get grades from stages data based on stageId)
export const useGradesFilter = (
  stagesWithGrades: StageWithGrades[],
  stageId?: string,
) => {
  const grades: FilterOption[] = stageId
    ? stagesWithGrades.find((s) => s.id === stageId)?.grades || []
    : [];

  return { grades, loading: false };
};

export default FilterSelect;
