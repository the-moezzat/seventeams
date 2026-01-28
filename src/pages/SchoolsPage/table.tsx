import { useEffect, useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Button,
  useDisclosure,
  Spinner,
} from "@nextui-org/react";
import SchoolIcon from "../../assets/SideBar/Open/school.svg";
import EditIcon from "../../assets/schools/Edit/Edit_Pencil_Line_01.svg";
import LightEditIcon from "../../assets/schools/dark/Edit_Pencil_Line_01.svg";
import LightSchoolIcon from "../../assets/SideBar/Open/default/school.svg";
import { useThemeStore } from "../../stores/ThemeStore";
import { useQuery } from "@apollo/client";
import { GET_SCHOOLS_PAGINATED, getSchools } from "../../graphql/School";
import Loading from "../../Components/Loading";
import { Link } from "react-router-dom";
import useTranslationStore from "@/stores/LanguageStore";
import { CiEdit } from "react-icons/ci";
import UpdateSchoolModal from "./UpdateSchoolModal";

type SchoolTableProps = {
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  setTotalCount: (count: number) => void;
  setHasMore: (hasMore: boolean) => void;
  setIsLoading: (loading: boolean) => void;
};

type School = {
  schoolId: string;
  name: string;
  uniqueId: string;
};

const SchoolTable = ({
  searchQuery,
  currentPage,
  itemsPerPage,
  setTotalCount,
  setHasMore,
  setIsLoading,
}: SchoolTableProps) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();

  const skip = (currentPage - 1) * itemsPerPage;

  const { data, loading, error, refetch } = useQuery(GET_SCHOOLS_PAGINATED, {
    variables: {
      skip,
      take: itemsPerPage,
      search: searchQuery || undefined,
      includeDeleted: false,
    },
    fetchPolicy: "cache-and-network",
  });
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  const updateSchoolModal = useDisclosure();

  useEffect(() => {
    if (data?.schools) {
      setTotalCount(data.schools.totalCount || 0);
      setHasMore(data.schools.hasMore || false);
    }
  }, [data, setTotalCount, setHasMore]);

  useEffect(() => {
    setIsLoading(loading);
  }, [loading, setIsLoading]);

  const handleEditSchool = (school: School) => {
    setSelectedSchool(school);
    updateSchoolModal.onOpen();
  };

  const columns = [
    // { key: "logo", label: getTranslation("logo") },
    { key: "school_number", label: getTranslation("school_number") },
    { key: "school_name", label: getTranslation("school_name") },
    { key: "students_count", label: getTranslation("students_count") },

    { key: "actions", label: getTranslation("actions") },
  ];

  const schoolsData: School[] = data?.schools?.items || [];
  if (error) {
    console.error(error);
    return (
      <div className="text-red-500 py-8 text-center">
        {getTranslation("error_loading_data")}
      </div>
    );
  }

  // Render mobile card for a school
  const renderMobileCard = (school: any) => (
    <div
      key={school.schoolId}
      className="
        bg-white/50 dark:bg-[#1e2330]/50
        rounded-xl
        border border-gray-200/50 dark:border-gray-700/30
        p-4
        space-y-3
      "
    >
      {/* Header: Name and School Number */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-gray-800 dark:text-white text-sm font-semibold flex-1">
          {school.name}
        </span>
        <span
          className="
            text-[10px] font-bold
            text-primary
            bg-gradient-to-r from-primary/10 to-emerald-500/10
            px-2 py-1 rounded
            border border-primary/20
            whitespace-nowrap
          "
        >
          #{school.uniqueId}
        </span>
      </div>

      {/* Stats Row */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-gray-500">{getTranslation("students_count")}:</span>
          <span
            className="
              text-[10px] font-bold
              text-gray-600 dark:text-gray-300
              bg-gray-100 dark:bg-gray-700
              px-2 py-0.5 rounded
            "
          >
            {school.studentsCount == 0 ? getTranslation("n_a") : school.studentsCount}
          </span>
        </div>
      </div>

      {/* Actions Row */}
      <div className="flex items-center gap-2 pt-2 border-t border-gray-100 dark:border-gray-700/50">
        {/* View Details */}
        <Link
          to={`/schools/${school.schoolId}`}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-br from-primary/10 to-emerald-400/10
            dark:from-primary/20 dark:to-emerald-400/20
            border border-primary/20 dark:border-primary/30
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>{getTranslation("view")}</span>
        </Link>

        {/* Edit */}
        <button
          onClick={() => handleEditSchool(school)}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-gradient-to-br from-primary/10 to-emerald-400/10
            dark:from-primary/20 dark:to-emerald-400/20
            border border-primary/20 dark:border-primary/30
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <CiEdit className="text-base" />
          <span>{getTranslation("edit")}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Card View */}
      <div
        className="
          md:hidden
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-xl
          border border-gray-200/50 dark:border-gray-700/30
          overflow-hidden
          shadow-sm
          relative
        "
        style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      >
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 z-10 flex items-center justify-center backdrop-blur-sm">
            <Spinner size="lg" color="primary" />
          </div>
        )}

        {schoolsData.length === 0 ? (
          <div className="py-12 text-gray-400 text-center">
            <svg
              className="w-12 h-12 mx-auto mb-3 opacity-40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            <p className="text-sm font-medium">{getTranslation("no_schools") || "No schools found"}</p>
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {schoolsData.map(renderMobileCard)}
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div
        className="
          hidden md:block
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          overflow-hidden
          shadow-sm
          relative
        "
      >
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 z-10 flex items-center justify-center backdrop-blur-sm">
            <Spinner size="lg" color="primary" />
          </div>
        )}
        <Table
          isHeaderSticky
          classNames={{
            base: "rounded-none",
            wrapper: "rounded-none bg-transparent shadow-none p-0",
            table: "rounded-none",
            tr: `
              bg-white/50 dark:bg-[#1e2330]/50 
              hover:bg-primary/5 dark:hover:bg-primary/10 
              transition-colors duration-200 
              border-b border-gray-100 dark:border-gray-800
            `,
            thead: "rounded-none",
            th: `
              bg-gradient-to-b from-primary/10 via-primary/5 to-transparent
              dark:from-primary/20 dark:via-primary/10 dark:to-transparent
              font-bold text-xs uppercase tracking-wider
              text-gray-700 dark:text-gray-200
              border-b-2 border-primary/30 dark:border-primary/40
              py-5 text-start
            `,
            sortIcon: "rounded-none",
          }}
          style={{ direction: language === "ar" ? "rtl" : "ltr" }}
        >
          <TableHeader>
            {columns.map((column, index) => (
              <TableColumn
                key={column.key}
                className={`
                    ${index === 0 ? "rounded-tl-2xl" : ""}
                    ${index === columns.length - 1 ? "rounded-tr-2xl" : ""}
                  `}
              >
                {column.label}
              </TableColumn>
            ))}
          </TableHeader>

          <TableBody
            emptyContent={
              <div className="py-16 text-gray-400 text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <p className="text-sm font-medium">No schools found</p>
              </div>
            }
          >
            {schoolsData?.map((school: any) => (
              <TableRow key={school.schoolId}>
                {/* School Number */}
                <TableCell>
                  <div className="flex items-center justify-start">
                    <span
                      className="
                        text-xs font-bold
                        text-primary
                        bg-gradient-to-r from-primary/10 to-emerald-500/10
                        px-3 py-1.5 rounded-lg
                        border border-primary/20
                      "
                    >
                      #{school.uniqueId}
                    </span>
                  </div>
                </TableCell>
                {/* Name */}
                <TableCell>
                  <span className="text-gray-800 dark:text-white text-sm font-semibold">
                    {school.name}
                  </span>
                </TableCell>

                {/* Students Count */}
                <TableCell>
                  <span
                    className="text-xs font-bold
                          text-gray-600 dark:text-gray-300
                          bg-gray-100 dark:bg-gray-700
                          px-3 py-1.5 rounded-lg"
                  >
                    {school.studentsCount == 0
                      ? getTranslation("n_a")
                      : school.studentsCount}
                  </span>
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <div className="flex items-center justify-start gap-2">
                    {/* View Details */}
                    <Link
                      to={`/schools/${school.schoolId}`}
                      className="
                        w-10 h-10 rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br from-primary/10 to-emerald-400/10
                        dark:from-primary/20 dark:to-emerald-400/10
                        hover:from-primary/20 hover:to-emerald-400/20
                        dark:hover:from-primary/30 dark:hover:to-emerald-400/20
                        border border-primary/20 dark:border-primary/30
                        hover:border-primary/40
                        transition-all duration-300
                        hover:scale-110 hover:shadow-lg hover:shadow-primary/10
                        group
                        text-primary
                      "
                      title="View Details"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="transition-transform duration-300 group-hover:scale-110"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </Link>

                    {/* Edit */}
                    <Button
                      onPress={() => handleEditSchool(school)}
                      variant="light"
                      color="primary"
                      className="
                        w-10 h-10 rounded-xl
                        flex items-center justify-center
                        bg-gradient-to-br from-primary/10 to-emerald-400/10
                        dark:from-primary/20 dark:to-emerald-400/10
                        hover:from-primary/20 hover:to-emerald-400/20
                        dark:hover:from-primary/30 dark:hover:to-emerald-400/20
                        border border-primary/20 dark:border-primary/30
                        hover:border-primary/40
                        transition-all duration-300
                        hover:scale-110 hover:shadow-lg hover:shadow-primary/10
                        group
                        p-0
                        min-w-10 min-h-10
                        text-primary
                      "
                    >
                      <CiEdit className="text-xl" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {selectedSchool && (
        <UpdateSchoolModal
          isOpen={updateSchoolModal.isOpen}
          onClose={updateSchoolModal.onClose}
          school={selectedSchool}
          onSuccess={refetch}
        />
      )}
    </>
  );
};

export default SchoolTable;
