import React, { useState, useCallback, useEffect } from "react";
import ControlCard from "@/Components/ControlCard";
import { Image, Button, useDisclosure } from "@nextui-org/react";
import AddIcon from "@/assets/students/add.svg";
import UserIcon from "@/assets/students/user.svg";
import ChooseGrade from "./ChooseGrade";
import ChooseClass from "./ChooseClass";
import GridSelected from "@/assets/students/grid-selected.svg";
import GridUnSelected from "@/assets/students/grid-unselected.svg";
import StackSelected from "@/assets/students/stack-selected.svg";
import StackUnSelected from "@/assets/students/stack-unselected.svg";
import StudentsStackViews from "@/Components/StudentsView/Stack";
import StudentsGridView from "@/Components/StudentsView/Grid";
import { GET_STUDENTS_PAGINATED, deleteStudent } from "@/graphql/students";
import { useQuery, useMutation } from "@apollo/client";
import { toast } from "sonner";
import Loading from "@/Components/Loading";
import { useThemeStore } from "@/stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import CreateStudentModal from "./CreateStudentModal";
import UpdateStudentModal from "./UpdateStudentModal";
import ImportStudentsModal from "./ImportStudentsModal";
import { useExportStudents } from "./useExportStudents";
import { Pagination, SearchInput, ConfirmDeleteModal } from "@/Components/shared";
import { GET_SECTIONS, GET_STAGES } from "@/graphql/EducationalStructure";
import SelectFilter from "@/Components/SelectFilter";
import { GET_SCHOOLS_PAGINATED } from "@/graphql/School";

// Import Icon
const ImportIcon = () => (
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
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
    />
  </svg>
);

// Export Icon
const ExportIcon = () => (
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
      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
    />
  </svg>
);

const PAGE_SIZE = 12;

// Close Icon for clear filter
const CloseIcon = () => (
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

const StudentsPage = () => {
  const { language, getTranslation } = useTranslationStore();
  const [activeTab, setActiveTab] = useState("stack");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    null
  );
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const { dark } = useThemeStore();

  const { data: stagesData } = useQuery(GET_STAGES);
  const { data: schoolsData } = useQuery(GET_SCHOOLS_PAGINATED, {
    variables: {
      skip: 0,
      take: 100,
      search: "",
      includeDeleted: false,
    },
  });

  const schoolsOption =
    schoolsData?.schools?.items?.map((s: any) => ({
      value: s.schoolId,
      label: s.name,
    })) || [];

  const stages =
    stagesData?.stages?.items?.map((s: any) => ({
      value: s.id,
      label: s.name,
    })) || [];

  const grades =
    stagesData?.stages?.items
      ?.find((s: any) => s.id === selectedStage)
      ?.grades.map((g: any) => ({
        value: g.id,
        label: g.name,
      })) || [];

  // Modal controls
  const createModal = useDisclosure();
  const updateModal = useDisclosure();
  const importModal = useDisclosure();
  const deleteModal = useDisclosure();

  // Delete state
  const [deleteStudentData, setDeleteStudentData] = useState<{
    id: string;
    name: string;
  } | null>(null);

  // Export hook
  const { exportStudents, loading: exportLoading } = useExportStudents();

  // Delete mutation
  const [deleteStudentMutation, { loading: deleteLoading }] = useMutation(
    deleteStudent,
    {
      onCompleted: () => {
        toast.success(
          getTranslation("student_deleted_success") || "Student deleted successfully"
        );
        deleteModal.onClose();
        setDeleteStudentData(null);
        refetch();
      },
      onError: (error) => {
        toast.error(error.message || getTranslation("delete_error") || "Failed to delete student");
      },
    }
  );

  // Server-side paginated query
  const {
    loading,
    error,
    data: studentsData,
    refetch,
  } = useQuery(GET_STUDENTS_PAGINATED, {
    variables: {
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      search: searchQuery || undefined,
      schoolId: selectedSchool || undefined,
      stageId: selectedStage || undefined,
      gradeId: selectedGrade || undefined,
    },
    fetchPolicy: "cache-and-network",
  });

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setPage(1); // Reset to first page on search
  }, []);

  useEffect(() => {
    setPage(1); // Reset to first page when filters change
    refetch();
  }, [selectedSchool, selectedStage, selectedGrade, refetch]);

  // const handleSelectFilterChange = useCallback((value: string) => {
  //   setPage(1); // Reset to first page on search
  // }, []);

  const handleEditStudent = (studentId: string) => {
    setSelectedStudentId(studentId);
    updateModal.onOpen();
  };

  const handleDeleteStudent = useCallback(
    (studentId: string, studentName: string) => {
      setDeleteStudentData({ id: studentId, name: studentName });
      deleteModal.onOpen();
    },
    [deleteModal]
  );

  const confirmDeleteStudent = useCallback(async () => {
    if (!deleteStudentData) return;
    await deleteStudentMutation({
      variables: {
        deleteStudentId: deleteStudentData.id,
      },
    });
  }, [deleteStudentData, deleteStudentMutation]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  // Get data from query result
  const studentsResult = studentsData?.students || {
    items: [],
    totalCount: 0,
    hasMore: false,
  };
  let students = studentsResult.items || [];
  const totalCount = studentsResult.totalCount || 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  // Client-side filtering for level and class (until we have server-side support)
  if (selectedLevel) {
    students = students.filter(
      (student: any) => student?.team?.name === selectedLevel
    );
  }
  if (selectedClass) {
    students = students.filter(
      (student: any) => student?.class?.number === selectedClass
    );
  }

  const clearFilters = () => {
    setSelectedLevel("");
    setSelectedClass("");
  };

  if (error) console.log(error.message);
  const isArabic = language === "ar";

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Students"
        title={getTranslation("students")}
        neasted={false}
        info="studentPageDescription"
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
          {/* Action buttons */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Add button */}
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
              onPress={createModal.onOpen}
            >
              <Image src={AddIcon} width={20} height={20} />
              <span>{getTranslation("add_student")}</span>
              <Image src={UserIcon} width={20} height={20} />
            </Button>

            {/* Import button */}
            <Button
              className="
                h-12 px-5 gap-2
                bg-gradient-to-r from-blue-500 to-blue-600
                hover:from-blue-600 hover:to-blue-700
                text-white font-semibold
                rounded-xl
                shadow-lg shadow-blue-500/25
                hover:shadow-xl hover:shadow-blue-500/30
                transition-all duration-300
                hover:scale-[1.02] active:scale-[0.98]
              "
              onPress={importModal.onOpen}
            >
              <ImportIcon />
              <span>{getTranslation("import_students") || "Import"}</span>
            </Button>

            {/* Export button */}
            <Button
              className="
                h-12 px-5 gap-2
                bg-gradient-to-r from-orange-500 to-orange-600
                hover:from-orange-600 hover:to-orange-700
                text-white font-semibold
                rounded-xl
                shadow-lg shadow-orange-500/25
                hover:shadow-xl hover:shadow-orange-500/30
                transition-all duration-300
                hover:scale-[1.02] active:scale-[0.98]
                disabled:opacity-60 disabled:cursor-not-allowed
              "
              onPress={() =>
                exportStudents({
                  schoolId: selectedSchool || undefined,
                  stageId: selectedStage || undefined,
                  gradeId: selectedGrade || undefined,
                  search: searchQuery || undefined,
                })
              }
              isDisabled={exportLoading}
            >
              {exportLoading ? (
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
                <ExportIcon />
              )}
              <span>{getTranslation("export_students") || "Export"}</span>
            </Button>
          </div>

          {/* Search box - now with debounced server-side search */}
          <SearchInput
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={getTranslation("search")}
            loading={loading}
          />
        </div>

        {/* Header with filters */}
        <div className="mt-6 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          {/* Title & count */}
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              {getTranslation("registered_students")}
            </h2>
            <span
              className="
                text-xs font-semibold
                text-primary
                bg-primary/10
                px-3 py-1 rounded-full
              "
            >
              {getTranslation("student_count").replace(
                "{count}",
                String(totalCount)
              )}
            </span>
          </div>

          {/* Filters & view toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Filters */}
            <div className="flex items-center gap-2">
              {/* <ChooseGrade
                stages={stages}
                selectedLevel={selectedStage}
                setSelectedLevel={setSelectedStage}
              /> */}
              <SelectFilter
                options={schoolsOption}
                selectedValue={selectedSchool}
                handleSelect={(option: any) => {
                  setSelectedSchool(option?.value || "");
                }}
                translated={false}
                placeholder={getTranslation("choose_school")}
                handleReset={() => {
                  setSelectedSchool("");
                }}
              />
              <SelectFilter
                options={stages}
                selectedValue={selectedStage}
                handleSelect={(option: any) => {
                  console.log("handleSelect 1");
                  setSelectedStage(option?.value || "");
                }}
                translated
                placeholder={getTranslation("choose_stage")}
                handleReset={() => {
                  setSelectedStage("");
                  setSelectedClass("");
                }}
              />
              {/* <ChooseClass
                grades={grades}
                selectedClass={selectedClass}
                setSelectedClass={setSelectedClass}
              /> */}
              <SelectFilter
                options={grades}
                selectedValue={selectedGrade}
                translated
                placeholder={getTranslation("choose_class")}
                handleReset={() => {
                  setSelectedGrade("");
                }}
                handleSelect={(option: any) => {
                  setSelectedGrade(option?.value || "");
                }}
              />
              {(selectedLevel || selectedClass) && (
                <Button
                  isIconOnly
                  size="sm"
                  className="
                    w-9 h-9 min-w-0 rounded-xl
                    bg-red-500/10 hover:bg-red-500/20
                    text-red-500
                    transition-all duration-300
                  "
                  onPress={clearFilters}
                >
                  <CloseIcon />
                </Button>
              )}
            </div>

            {/* View toggle */}
            {/* <div
              className="
                flex items-center
                bg-gray-100 dark:bg-white/5
                rounded-xl p-1
                border border-gray-200/50 dark:border-gray-700/50
              "
            >
              <button
                onClick={() => setActiveTab("stack")}
                className={`
                  w-10 h-9 rounded-lg
                  flex items-center justify-center
                  transition-all duration-300
                  ${
                    activeTab === "stack"
                      ? "bg-gradient-to-r from-primary to-emerald-400  shadow-sm"
                      : "hover:bg-white/50 dark:hover:bg-gray-700/50"
                  }
                `}
              >
                <Image
                  src={
                    activeTab === "stack" || dark
                      ? StackSelected
                      : StackUnSelected
                  }
                  width={20}
                  height={20}
                  radius="none"
                />
              </button>
              <button
                onClick={() => setActiveTab("grid")}
                className={`
                  w-10 h-9 rounded-lg
                  flex items-center justify-center
                  transition-all duration-300
                  ${
                    activeTab === "grid"
                      ? "bg-gradient-to-r from-primary to-emerald-400 shadow-sm"
                      : "hover:bg-white/50 dark:hover:bg-gray-700/50"
                  }
                `}
              >
                <Image
                  src={
                    activeTab === "grid" || dark ? GridSelected : GridUnSelected
                  }
                  width={20}
                  height={20}
                  radius="none"
                />
              </button>
            </div> */}
          </div>
        </div>

        {/* Content */}
        <div className="mt-6">
          {loading && !studentsData ? (
            <div className="py-12">
              <Loading />
            </div>
          ) : (
            students &&
            (activeTab === "stack" ? (
              <StudentsStackViews
                students={students}
                onEditStudent={handleEditStudent}
                onDeleteStudent={handleDeleteStudent}
              />
            ) : (
              <StudentsGridView
                students={students}
                onEditStudent={handleEditStudent}
                onDeleteStudent={handleDeleteStudent}
              />
            ))
          )}
        </div>

        {/* Pagination */}
        {/* {totalCount > PAGE_SIZE && ( */}
        <div className="mt-6">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalCount={totalCount}
            pageSize={PAGE_SIZE}
            onPageChange={handlePageChange}
            loading={loading}
          />
        </div>
        {/* )} */}
      </div>

      {/* Create Student Modal */}
      <CreateStudentModal
        data={stagesData}
        schoolsData={schoolsData}
        isOpen={createModal.isOpen}
        onClose={createModal.onClose}
        onSuccess={() => refetch()}
      />

      {/* Update Student Modal */}
      <UpdateStudentModal
        data={stagesData}
        schoolsData={schoolsData}
        isOpen={updateModal.isOpen}
        onClose={() => {
          updateModal.onClose();
          setSelectedStudentId(null);
        }}
        studentId={selectedStudentId}
        onSuccess={() => refetch()}
      />

      {/* Import Students Modal */}
      <ImportStudentsModal
        isOpen={importModal.isOpen}
        onClose={importModal.onClose}
        onSuccess={() => refetch()}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => {
          deleteModal.onClose();
          setDeleteStudentData(null);
        }}
        onConfirm={confirmDeleteStudent}
        itemName={deleteStudentData?.name}
        loading={deleteLoading}
      />
    </div>
  );
};

export default StudentsPage;
