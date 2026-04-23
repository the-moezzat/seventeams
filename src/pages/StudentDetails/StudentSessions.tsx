import { useState, useCallback } from "react";
import { useQuery } from "@apollo/client";
import { motion } from "framer-motion";
import { Button } from "@nextui-org/react";
import useTranslationStore from "@/stores/LanguageStore";
import { GET_STUDENT_SESSIONS } from "@/graphql/students";
import { DataTable, Pagination } from "@/Components/shared";
import type { Column } from "@/Components/shared";

const PAGE_SIZE = 10;

// Icons
const CalendarIcon = () => (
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
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
    />
  </svg>
);

const FilterIcon = () => (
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
      d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z"
    />
  </svg>
);

const ClearIcon = () => (
  <svg
    width="16"
    height="16"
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
);

type Session = {
  id: string;
  experimentName: string;
  startedAt: string;
  endedAt: string | null;
  /** Elapsed time in seconds (always use this for the duration column). */
  duration: number | null;
  practicalGrade: number;
  theoreticalGrade: number;
};

type StudentSessionsProps = {
  studentId: string;
};

// Format date helper
const formatDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Format time helper
const formatTime = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format duration helper — values are in seconds
const formatDurationSeconds = (totalSeconds: number | null): string => {
  if (
    totalSeconds === null ||
    totalSeconds === undefined ||
    !Number.isFinite(totalSeconds) ||
    totalSeconds < 0
  ) {
    return "-";
  }
  if (totalSeconds === 0) return "0s";
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  }
  return `${secs}s`;
};

// Get grade color
const getGradeColor = (grade: number): string => {
  if (grade >= 70) return "text-green-500";
  if (grade >= 50) return "text-amber-500";
  return "text-red-500";
};

// Skeleton loader
const SessionsSkeleton = () => (
  <div className="space-y-4">
    <div className="h-16 bg-gray-200 dark:bg-gray-700/50 rounded-2xl animate-pulse" />
    <div className="h-12 bg-gray-200 dark:bg-gray-700/50 rounded-xl animate-pulse" />
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className="h-16 bg-gray-200 dark:bg-gray-700/50 rounded-xl animate-pulse"
      />
    ))}
  </div>
);

const StudentSessions = ({ studentId }: StudentSessionsProps) => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // Filter state
  const [page, setPage] = useState(1);
  const [startedAtFrom, setStartedAtFrom] = useState<string>("");
  const [startedAtTo, setStartedAtTo] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  // Query sessions
  const { data, loading, refetch } = useQuery(GET_STUDENT_SESSIONS, {
    variables: {
      studentId,
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      startedAtFrom: startedAtFrom
        ? new Date(startedAtFrom).toISOString()
        : undefined,
      startedAtTo: startedAtTo
        ? new Date(startedAtTo + "T23:59:59").toISOString()
        : undefined,
    },
    skip: !studentId,
  });

  const handleApplyFilters = useCallback(() => {
    setPage(1);
    refetch();
  }, [refetch]);

  const handleClearFilters = useCallback(() => {
    setStartedAtFrom("");
    setStartedAtTo("");
    setPage(1);
    refetch();
  }, [refetch]);

  const hasFilters = startedAtFrom || startedAtTo;

  const sessions = data?.studentSessions?.sessions || [];
  const total = data?.studentSessions?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const columns: Column<Session>[] = [
    {
      key: "experimentName",
      label: "experiment",
      render: (session) => (
        <div className="flex flex-col">
          <span className="font-semibold text-gray-800 dark:text-white">
            {getTranslation(session.experimentName)}
          </span>
        </div>
      ),
    },
    {
      key: "startedAt",
      label: "started_at",
      render: (session) => (
        <div className="flex flex-col">
          <span className="text-gray-800 dark:text-white text-sm">
            {formatDate(session.startedAt)}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatTime(session.startedAt)}
          </span>
        </div>
      ),
    },
    {
      key: "endedAt",
      label: "ended_at",
      render: (session) => (
        <div className="flex flex-col">
          {session.endedAt ? (
            <>
              <span className="text-gray-800 dark:text-white text-sm">
                {formatDate(session.endedAt)}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {formatTime(session.endedAt)}
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-amber-500 bg-amber-500/10 px-2 py-1 rounded-lg inline-block">
              {getTranslation("in_progress")}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "duration",
      label: "duration",
      render: (session) => (
        <span className="text-gray-600 dark:text-gray-300">
          {formatDurationSeconds(session.duration)}
        </span>
      ),
    },
    {
      key: "practicalGrade",
      label: "practical_grade",
      render: (session) => (
        <span
          className={`font-semibold ${getGradeColor(session.practicalGrade)}`}
        >
          {session.practicalGrade}%
        </span>
      ),
    },
    {
      key: "theoreticalGrade",
      label: "theoretical_grade",
      render: (session) => (
        <span
          className={`font-semibold ${getGradeColor(session.theoreticalGrade)}`}
        >
          {session.theoreticalGrade}%
        </span>
      ),
    },
  ];

  if (loading && !data) {
    return <SessionsSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Filters Bar */}
      <div
        className="
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          p-4
        "
      >
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          {/* Filter Toggle */}
          <Button
            className={`
              h-11 px-5 gap-2
              ${
                showFilters
                  ? "bg-gradient-to-r from-primary to-emerald-400 text-white"
                  : "bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300"
              }
              font-medium
              rounded-xl
              transition-all duration-300
            `}
            onPress={() => setShowFilters(!showFilters)}
          >
            <FilterIcon />
            <span>{getTranslation("filters")}</span>
            {hasFilters && (
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            )}
          </Button>

          {/* Session Count */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {getTranslation("total_sessions")}:
            </span>
            <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">
              {total}
            </span>
          </div>
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-gray-200/50 dark:border-gray-700/30"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Started At From */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <CalendarIcon />
                  {getTranslation("from_date")}
                </label>
                <input
                  type="date"
                  value={startedAtFrom}
                  onChange={(e) => setStartedAtFrom(e.target.value)}
                  className="
                    w-full h-11 px-4
                    bg-gray-50 dark:bg-white/5
                    border border-gray-200 dark:border-gray-700
                    rounded-xl
                    text-gray-800 dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
                    transition-all duration-200
                  "
                />
              </div>

              {/* Started At To */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <CalendarIcon />
                  {getTranslation("to_date")}
                </label>
                <input
                  type="date"
                  value={startedAtTo}
                  onChange={(e) => setStartedAtTo(e.target.value)}
                  className="
                    w-full h-11 px-4
                    bg-gray-50 dark:bg-white/5
                    border border-gray-200 dark:border-gray-700
                    rounded-xl
                    text-gray-800 dark:text-white
                    focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
                    transition-all duration-200
                  "
                />
              </div>

              {/* Apply Button */}
              <div className="flex items-end">
                <Button
                  className="
                    h-11 w-full
                    bg-gradient-to-r from-primary to-emerald-400
                    text-white font-semibold
                    rounded-xl
                    shadow-lg shadow-primary/25
                    transition-all duration-300
                  "
                  onPress={handleApplyFilters}
                >
                  {getTranslation("apply_filters")}
                </Button>
              </div>

              {/* Clear Button */}
              <div className="flex items-end">
                <Button
                  className="
                    h-11 w-full
                    bg-gray-100 dark:bg-white/5
                    text-gray-700 dark:text-gray-300
                    font-medium
                    rounded-xl
                    transition-all duration-300
                  "
                  onPress={handleClearFilters}
                  isDisabled={!hasFilters}
                >
                  <ClearIcon />
                  <span className="ms-2">
                    {getTranslation("clear_filters")}
                  </span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Sessions Table */}
      <DataTable
        columns={columns}
        data={sessions}
        loading={loading}
        emptyMessage="no_sessions"
        getRowKey={(session) => session.id}
      />

      {/* Pagination */}
      {total > PAGE_SIZE && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalCount={total}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
          loading={loading}
        />
      )}
    </motion.div>
  );
};

export default StudentSessions;
