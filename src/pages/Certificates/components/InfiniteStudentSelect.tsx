import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery } from "@apollo/client";
import { GET_STUDENTS_PAGINATED } from "@/graphql/students";
import { cn } from "@/lib/utils";
import useTranslationStore from "@/stores/LanguageStore";
import { useThemeStore } from "@/stores/ThemeStore";

// Icons
const SearchIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 22L20 20"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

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

const UserIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.59 22C20.59 18.13 16.74 15 12 15C7.26 15 3.41 18.13 3.41 22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LoadingSpinner = () => (
  <div className="flex justify-center py-4">
    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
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

export type StudentOption = {
  studentId: string;
  name: string;
  facilityId: string;
  schoolName: string;
  stageName: string;
  gradeName: string;
  sectionName: string;
};

type InfiniteStudentSelectProps = {
  selectedStudent: StudentOption | null;
  onSelect: (student: StudentOption | null) => void;
  className?: string;
  schoolId?: string;
  stageId?: string;
  gradeId?: string;
};

const PAGE_SIZE = 10;

const InfiniteStudentSelect = ({
  selectedStudent,
  onSelect,
  className,
  schoolId,
  stageId,
  gradeId,
}: InfiniteStudentSelectProps) => {
  const { getTranslation, language } = useTranslationStore();
  const { dark } = useThemeStore();
  const isRTL = language === "ar";

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [students, setStudents] = useState<StudentOption[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Debounce search and reset on filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
      setStudents([]);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset students when filters change
  useEffect(() => {
    setPage(1);
    setStudents([]);
  }, [schoolId, stageId, gradeId]);

  // Query for students
  const { loading, data, fetchMore } = useQuery(GET_STUDENTS_PAGINATED, {
    variables: {
      skip: 0,
      take: PAGE_SIZE,
      search: debouncedSearch || undefined,
      schoolId: schoolId || undefined,
      stageId: stageId || undefined,
      gradeId: gradeId || undefined,
    },
    fetchPolicy: "cache-and-network",
    skip: !isOpen,
  });

  // Process data when it arrives
  useEffect(() => {
    if (data?.students?.items) {
      const mappedStudents = data.students.items.map((s: any) => ({
        studentId: s.studentId,
        name: s.name,
        facilityId: s.facilityId || "",
        schoolName: s.school?.name || "",
        stageName: s.stage?.name || "",
        gradeName: s.grade?.name || "",
        sectionName: s.section?.name || "",
      }));
      setStudents(mappedStudents);
      setHasMore(data.students.hasMore);
    }
  }, [data]);

  // Handle scroll for infinite loading
  const handleScroll = useCallback(() => {
    if (!listRef.current || loading || !hasMore) return;

    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    if (scrollHeight - scrollTop <= clientHeight + 50) {
      const newSkip = page * PAGE_SIZE;
      fetchMore({
        variables: {
          skip: newSkip,
          take: PAGE_SIZE,
          search: debouncedSearch || undefined,
          schoolId: schoolId || undefined,
          stageId: stageId || undefined,
          gradeId: gradeId || undefined,
        },
      }).then((result) => {
        if (result.data?.students?.items) {
          const newStudents = result.data.students.items.map((s: any) => ({
            studentId: s.studentId,
            name: s.name,
            facilityId: s.facilityId || "",
            schoolName: s.school?.name || "",
            stageName: s.stage?.name || "",
            gradeName: s.grade?.name || "",
            sectionName: s.section?.name || "",
          }));
          setStudents((prev) => [...prev, ...newStudents]);
          setHasMore(result.data.students.hasMore);
          setPage((prev) => prev + 1);
        }
      });
    }
  }, [loading, hasMore, page, fetchMore, debouncedSearch]);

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

  const handleSelect = (student: StudentOption) => {
    onSelect(student);
    setIsOpen(false);
    setSearch("");
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(null);
    setSearch("");
  };

  return (
    <div ref={dropdownRef} className={cn("relative", className)}>
      <label
        className={cn(
          "block text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1.5 md:mb-2",
          isRTL ? "mr-1" : "ml-1",
        )}
      >
        {getTranslation("student_name")}
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full h-12 md:h-14 px-3 md:px-4 rounded-lg md:rounded-xl",
          "flex items-center justify-between gap-2 md:gap-3",
          "transition-all duration-300",
          selectedStudent
            ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-lg shadow-primary/25"
            : "bg-gray-100/80 dark:bg-white/5 text-gray-600 dark:text-gray-300",
          "border",
          selectedStudent
            ? "border-transparent"
            : "border-gray-200/50 dark:border-gray-700/50",
          "hover:shadow-md",
          isOpen && "ring-2 ring-primary/30",
        )}
      >
        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
          <span
            className={cn(
              "flex-shrink-0",
              selectedStudent ? "text-white" : "text-gray-400",
            )}
          >
            <UserIcon />
          </span>
          <span className="truncate font-medium text-sm">
            {selectedStudent
              ? selectedStudent.name
              : getTranslation("choose_student_name")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {selectedStudent && (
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
            "overflow-hidden",
            "animate-in fade-in slide-in-from-top-2 duration-200",
          )}
          style={{ direction: isRTL ? "rtl" : "ltr" }}
        >
          {/* Search Input */}
          <div className="p-3 border-b border-gray-100 dark:border-gray-700/50">
            <div
              className={cn(
                "flex items-center gap-2 px-3 h-10 rounded-lg",
                "bg-gray-100 dark:bg-white/5",
                "border border-gray-200/50 dark:border-gray-700/50",
                "focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20",
              )}
            >
              <span className="text-gray-400">
                <SearchIcon />
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={getTranslation("search")}
                className={cn(
                  "flex-1 bg-transparent text-sm",
                  "text-gray-700 dark:text-gray-200",
                  "placeholder:text-gray-400",
                  "outline-none",
                )}
                autoFocus
              />
            </div>
          </div>

          {/* Options List */}
          <div
            ref={listRef}
            onScroll={handleScroll}
            className="max-h-64 overflow-y-auto p-2"
          >
            {loading && students.length === 0 ? (
              <LoadingSpinner />
            ) : students.length === 0 ? (
              <div className="py-6 text-center text-gray-400 text-sm">
                {getTranslation("no_data_found")}
              </div>
            ) : (
              <>
                {students.map((student) => (
                  <button
                    key={student.studentId}
                    onClick={() => handleSelect(student)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg",
                      "transition-all duration-200",
                      selectedStudent?.studentId === student.studentId
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-gray-100 dark:hover:bg-white/5 text-gray-700 dark:text-gray-200",
                    )}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        "bg-gradient-to-br from-primary/20 to-emerald-500/20",
                      )}
                    >
                      <UserIcon />
                    </div>
                    <div className="flex-1 text-start">
                      <div className="font-semibold">{student.name}</div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        {student.facilityId && `#${student.facilityId}`}
                        {student.schoolName && ` • ${student.schoolName}`}
                      </div>
                    </div>
                  </button>
                ))}
                {loading && students.length > 0 && <LoadingSpinner />}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InfiniteStudentSelect;
