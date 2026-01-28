import { useCallback, useEffect, useState } from "react";
import SelectedSchoolIcon from "../../assets/SideBar/Open/school.svg";
import ControlCard from "../../Components/ControlCard";
import { Image, Button, useDisclosure } from "@nextui-org/react";
import AddIcon from "../../assets/students/add.svg";
import { useNavigate } from "react-router-dom";
import SchoolTable from "./table";
import useTranslationStore from "@/stores/LanguageStore";
import CreateSchoolModal from "./CreateSchoolModal";
import { useQuery } from "@apollo/client";
import { GET_SCHOOLS_PAGINATED, getSchools } from "../../graphql/School";
import Loading from "@/Components/Loading";
import UpdateSchoolModal from "./UpdateSchoolModal";
import { SearchInput, Pagination } from "@/Components/shared";

// Search Icon Component
const SearchIcon = () => (
  <svg
    width="20"
    height="20"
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

const ITEMS_PER_PAGE = 10;
const SchoolsPage = () => {
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [schools, setSchools] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const { language, getTranslation } = useTranslationStore();
  const { data, loading, error, refetch } = useQuery(GET_SCHOOLS_PAGINATED);

  const isArabic = language === "ar";
  const createModal = useDisclosure();
  const updateModal = useDisclosure();
  const [selectedSchoolId, setSelectedSchoolId] = useState<string | null>(null);

  const handleSearch = useCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1); // Reset to first page on search
  }, []);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
  // useEffect(() => {
  //   if (data) {
  //     setSchools(data.schools.totalCount || 0);
  //   }
  // }, [data, setSchools]);

  // if (loading) {
  //   return (
  //     <div className="py-12">
  //       <Loading />
  //     </div>
  //   );
  // }

  // let schoolsData = data?.schools?.items || [];
  // if (searchQuery) {
  //   schoolsData = schoolsData.filter(
  //     (school: any) =>
  //       school.name.toLowerCase().includes(searchQuery) ||
  //       school.uniqueId?.toString().includes(searchQuery)
  //   );
  // }
  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Schools"
        title={getTranslation("sidebar-schools")}
        neasted={false}
        info="schoolPageDescription"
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
            // onPress={() => navigate("/schools/create")}
            onPress={createModal.onOpen}
          >
            <Image src={AddIcon} width={18} height={18} className="md:w-5 md:h-5" />
            <span className="truncate">{getTranslation("add_school")}</span>
            <img src={SelectedSchoolIcon} width={20} height={16} alt="" className="md:w-[22px] md:h-[18px]" />
          </Button>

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
            {getTranslation("registered_schools")}
          </h2>
          {/* <span
            className="
              text-[10px] md:text-xs font-semibold
              text-primary
              bg-primary/10
              px-2 md:px-3 py-0.5 md:py-1 rounded-full
            "
          >
            {totalCount}
          </span> */}
        </div>

        {/* Table */}
        <div className="mt-4 md:mt-6">
          <SchoolTable
            // schoolsData={schoolsData}
            // refetch={refetch}
            // onEditSchool={updateModal.onOpen}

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
      <CreateSchoolModal
        isOpen={createModal.isOpen}
        onClose={createModal.onClose}
        onSuccess={() => refetch()}
      />
    </div>
  );
};

export default SchoolsPage;
