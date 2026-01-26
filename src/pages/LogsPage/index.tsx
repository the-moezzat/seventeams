import { useState, useEffect } from "react";
import ControlCard from "../../Components/ControlCard";
import CalendarIcon from "../../assets/LogsAsessts/calendar-month.svg";
import { Button } from "@nextui-org/react";
import LogsTable from "./_components/LogsTable";
import { useQuery } from "@apollo/client";
import { GETLOGS } from "../../graphql/LogsQuery";
import CalendarComponent from "./_components/Calendar";
import { useDisclosure } from "@nextui-org/react";
import useTranslationStore from "@/stores/LanguageStore";
import { Pagination } from "@/Components/shared/Pagination";

const PAGE_SIZE = 10;

const LogsPage = () => {
  const { language, getTranslation } = useTranslationStore();
  const isArabic = language === "ar";

  const [currentPage, setCurrentPage] = useState(1);
  const [dateRange, setDateRange] = useState<[Date, Date] | null>(null);
  const [total, setTotal] = useState(0);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Build query variables with optional date filters
  const queryVariables: {
    skip: number;
    take: number;
    startDate?: string;
    endDate?: string;
  } = {
    skip: (currentPage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
  };

  // Add date filters if a range is selected
  if (dateRange) {
    // Start of the start date (00:00:00)
    const startDate = new Date(dateRange[0]);
    startDate.setHours(0, 0, 0, 0);
    queryVariables.startDate = startDate.toISOString();

    // End of the end date (23:59:59)
    const endDate = new Date(dateRange[1]);
    endDate.setHours(23, 59, 59, 999);
    queryVariables.endDate = endDate.toISOString();
  }

  const { loading, error, data, refetch } = useQuery(GETLOGS, {
    variables: queryVariables,
    fetchPolicy: "no-cache",
  });

  const logs = data?.logs || [];

  useEffect(() => {
    if (data?.logsCount !== undefined) {
      setTotal(data.logsCount);
    }
  }, [data]);

  // Reset to page 1 when date filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [dateRange]);

  if (error) return <p>{getTranslation("error")}</p>;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleDateSelect = (selectedDate: [Date, Date] | null) => {
    setDateRange(selectedDate);
  };

  const handleClearFilter = () => {
    setDateRange(null);
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div className="flex flex-col min-h-full">
      <CalendarComponent
        isOpen={isOpen}
        onClose={onClose}
        dateRange={dateRange}
        onDateSelect={handleDateSelect}
        onClearFilter={handleClearFilter}
      />

      {/* Full-width navbar */}
      <ControlCard
        icon="System"
        title={getTranslation("systemLog")}
        neasted={false}
        info="logsPageDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {/* Top action bar */}
        <div
          className="
            w-full
            bg-white/70 dark:bg-[#1e2330]/80
            backdrop-blur-xl
            rounded-2xl
            border border-gray-200/50 dark:border-gray-700/30
            p-4
            flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between
          "
        >
          {/* Filter button */}
          <div className="flex items-center gap-3">
            <Button
              className="
                h-12 px-5 gap-3
                bg-gradient-to-r from-primary to-emerald-400
                hover:from-primary hover:to-primary
                text-white font-semibold
                rounded-xl
                shadow-lg shadow-primary/25
                hover:shadow-xl hover:shadow-primary/30
                transition-all duration-300
                hover:scale-[1.02] active:scale-[0.98]
              "
              onPress={onOpen}
            >
              <img src={CalendarIcon} alt="" className="w-5 h-5" />
              <span>{getTranslation("period")}</span>
            </Button>

            {/* Date range indicator */}
            {dateRange && (
              <div
                className="
                  flex items-center gap-2
                  px-4 py-2
                  bg-primary/10
                  rounded-xl
                  text-sm font-medium text-primary
                "
              >
                <span>
                  {dateRange[0].toLocaleDateString()} -{" "}
                  {dateRange[1].toLocaleDateString()}
                </span>
                <button
                  onClick={handleClearFilter}
                  className="
                    ml-2 w-5 h-5
                    flex items-center justify-center
                    rounded-full
                    bg-primary/20 hover:bg-primary/30
                    transition-colors duration-200
                  "
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Header with count */}
        <div className="mt-6 flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {getTranslation("systemLog")}
          </h2>
          <span
            className="
              text-xs font-semibold
              text-primary
              bg-primary/10
              px-3 py-1 rounded-full
            "
          >
            {total}
          </span>
        </div>

        {/* Table */}
        <div className="mt-6">
          <LogsTable loading={loading} logs={logs} />
        </div>

        {/* Pagination */}
        {total > 0 && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalCount={total}
              pageSize={PAGE_SIZE}
              onPageChange={handlePageChange}
              loading={loading}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default LogsPage;