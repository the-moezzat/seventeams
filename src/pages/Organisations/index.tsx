import { useState, useCallback } from "react";
import ControlCard from "@/Components/ControlCard";
import { Image, Button, useDisclosure } from "@nextui-org/react";
import AddIcon from "@/assets/students/add.svg";
import OrganisationsTable from "./Table";
import CreateOrganisationModal from "./CreateOrganisationModal";
import useTranslationStore from "@/stores/LanguageStore";
import { canCreateOrganisation } from "@/utils/permissions";
import { SearchInput, Pagination } from "@/Components/shared";

// Organisation Icon
const OrgIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.5 17H17.5M6.5 17L3.5 21M6.5 17V12M17.5 17L20.5 21M17.5 17V12M6.5 12H17.5M6.5 12L4 3H20L17.5 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ITEMS_PER_PAGE = 10;

const OrganisationsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { language, getTranslation } = useTranslationStore();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isArabic = language === "ar";

  const handleSearch = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Settings"
        title={getTranslation("organisations")}
        neasted={false}
        info="organisationsPageDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-4 md:px-6 py-4 md:py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {/* Top action bar */}
        <div
          className="
            w-full
            bg-white/70 dark:bg-[#1e2330]/80
            backdrop-blur-xl
            rounded-xl md:rounded-2xl
            border border-gray-200/50 dark:border-gray-700/30
            p-3 md:p-4
            flex flex-col sm:flex-row gap-3 md:gap-4 sm:items-center sm:justify-between
          "
        >
          {/* Add button */}
          {canCreateOrganisation() && (
            <Button
              className="
                h-10 md:h-12 px-4 md:px-5 gap-2 md:gap-3
                bg-gradient-to-r from-primary to-emerald-400
                hover:from-primary hover:to-primary
                text-white font-semibold
                text-sm md:text-base
                rounded-lg md:rounded-xl
                shadow-lg shadow-primary/25
                hover:shadow-xl hover:shadow-primary/30
                transition-all duration-300
                hover:scale-[1.02] active:scale-[0.98]
                w-full sm:w-auto
              "
              onPress={onOpen}
            >
              <Image src={AddIcon} width={18} height={18} className="md:w-5 md:h-5" />
              <span className="truncate">{getTranslation("add_organisation")}</span>
              <OrgIcon />
            </Button>
          )}

          {/* Search box */}
          <div className="flex-1 w-full sm:max-w-md">
            <SearchInput
              value={searchQuery}
              onChange={handleSearch}
              placeholder={getTranslation("search")}
              debounceMs={500}
              // isRTL={isArabic}
            />
          </div>
        </div>

        {/* Header with count */}
        <div className="mt-4 md:mt-6 flex items-center gap-2 md:gap-3">
          <h2 className="text-base md:text-xl font-bold text-gray-800 dark:text-white">
            {getTranslation("registered_organisations")}
          </h2>
          <span
            className="
              text-[10px] md:text-xs font-semibold
              text-primary
              bg-primary/10
              px-2 md:px-3 py-0.5 md:py-1 rounded-full
            "
          >
            {totalCount}
          </span>
        </div>

        {/* Table */}
        <div className="mt-4 md:mt-6">
          <OrganisationsTable
            searchQuery={searchQuery}
            currentPage={currentPage}
            itemsPerPage={ITEMS_PER_PAGE}
            setTotalCount={setTotalCount}
            setHasMore={setHasMore}
            setIsLoading={setIsLoading}
          />
        </div>

        {/* Pagination */}
        {totalCount > 0 && (
          <div className="mt-4 md:mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              totalCount={totalCount}
              pageSize={ITEMS_PER_PAGE}
              loading={isLoading}
            />
          </div>
        )}
      </div>

      <CreateOrganisationModal isOpen={isOpen} onClose={onClose} />
    </div>
  );
};

export default OrganisationsPage;
