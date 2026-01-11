import useTranslationStore from "@/stores/LanguageStore";
import { useEffect } from "react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  loading?: boolean;
};

const ChevronLeft = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const ChevronDoubleLeft = () => (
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
      d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
    />
  </svg>
);

const ChevronDoubleRight = () => (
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
      d="M13 5l7 7-7 7M5 5l7 7-7 7"
    />
  </svg>
);

export function Pagination({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  loading = false,
}: PaginationProps) {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalCount);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      // Show pages around current
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div
      className={`
        flex flex-col sm:flex-row items-center justify-between gap-4
        p-4
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
      `}
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      {/* Results info */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {getTranslation("showing") || "Showing"}{" "}
          <span className="font-semibold text-gray-800 dark:text-white">
            {startItem}-{endItem}
          </span>{" "}
          {getTranslation("of") || "of"}{" "}
          <span className="font-semibold text-gray-800 dark:text-white">
            {totalCount}
          </span>
        </span>

        {/* Page size selector */}
        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            disabled={loading}
            className={`
              h-9 px-3 rounded-lg
              bg-gray-100 dark:bg-white/5
              border border-gray-200/50 dark:border-gray-700/50
              text-sm text-gray-700 dark:text-gray-200
              font-medium
              outline-none
              focus:border-primary/50 focus:ring-2 focus:ring-primary/20
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size} / {getTranslation("page") || "page"}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1 || loading}
          className={`
            w-9 h-9 rounded-lg
            flex items-center justify-center
            text-gray-600 dark:text-gray-400
            hover:bg-gray-100 dark:hover:bg-white/5
            hover:text-primary
            transition-all duration-200
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent
          `}
        >
          {isRTL ? <ChevronDoubleRight /> : <ChevronDoubleLeft />}
        </button>

        {/* Previous page */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className={`
            w-9 h-9 rounded-lg
            flex items-center justify-center
            text-gray-600 dark:text-gray-400
            hover:bg-gray-100 dark:hover:bg-white/5
            hover:text-primary
            transition-all duration-200
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent
          `}
        >
          {isRTL ? <ChevronRight /> : <ChevronLeft />}
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1 mx-2">
          {getPageNumbers().map((page, index) =>
            typeof page === "string" ? (
              <span
                key={`ellipsis-${index}`}
                className="w-9 h-9 flex items-center justify-center text-gray-400"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                disabled={loading}
                className={`
                  min-w-[36px] h-9 px-2 rounded-lg
                  flex items-center justify-center
                  text-sm font-medium
                  transition-all duration-200
                  ${
                    currentPage === page
                      ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5"
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                {page}
              </button>
            )
          )}
        </div>

        {/* Next page */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className={`
            w-9 h-9 rounded-lg
            flex items-center justify-center
            text-gray-600 dark:text-gray-400
            hover:bg-gray-100 dark:hover:bg-white/5
            hover:text-primary
            transition-all duration-200
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent
          `}
        >
          {isRTL ? <ChevronLeft /> : <ChevronRight />}
        </button>

        {/* Last page */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages || loading}
          className={`
            w-9 h-9 rounded-lg
            flex items-center justify-center
            text-gray-600 dark:text-gray-400
            hover:bg-gray-100 dark:hover:bg-white/5
            hover:text-primary
            transition-all duration-200
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent
          `}
        >
          {isRTL ? <ChevronDoubleLeft /> : <ChevronDoubleRight />}
        </button>
      </div>
    </div>
  );
}

export default Pagination;
