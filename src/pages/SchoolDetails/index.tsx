import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { toast } from "sonner";
import { Button, useDisclosure } from "@nextui-org/react";
import ControlCard from "@/Components/ControlCard";
import { DataTable, Pagination, ConfirmDeleteModal, SearchInput } from "@/Components/shared";
import Loading from "@/Components/Loading";
import useTranslationStore from "@/stores/LanguageStore";
import {
  GET_SCHOOL_DETAILS,
  GET_GRADES,
  GET_SEMESTERS,
  GET_SECTIONS,
  CREATE_GRADE,
  UPDATE_GRADE,
  DELETE_GRADE,
  CREATE_SEMESTER,
  UPDATE_SEMESTER,
  DELETE_SEMESTER,
  CREATE_SECTION,
  UPDATE_SECTION,
  DELETE_SECTION,
} from "@/graphql/School";
import AcademicItemModal from "./AcademicItemModal";
import SchoolDashboard from "./SchoolDashboard";
import type { Column } from "@/Components/shared";

// Icons
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const AddIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
  </svg>
);

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
);

type AcademicItem = {
  id: string;
  name: string;
  schoolId: string;
  createdAt: string;
};

type TabType = "dashboard" | "grades" | "semesters" | "sections";

const PAGE_SIZE = 10;

const SchoolDetailsPage = () => {
  const { id: schoolId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // State
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<AcademicItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<AcademicItem | null>(null);

  // Modal controls
  const createModal = useDisclosure();
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();

  // Queries
  const { data: schoolData, loading: schoolLoading } = useQuery(GET_SCHOOL_DETAILS, {
    variables: { schoolId },
    skip: !schoolId,
  });

  const { data: gradesData, loading: gradesLoading, refetch: refetchGrades } = useQuery(GET_GRADES, {
    variables: { schoolId, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, search: search || undefined },
    skip: !schoolId || activeTab !== "grades",
  });

  const { data: semestersData, loading: semestersLoading, refetch: refetchSemesters } = useQuery(GET_SEMESTERS, {
    variables: { schoolId, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, search: search || undefined },
    skip: !schoolId || activeTab !== "semesters",
  });

  const { data: sectionsData, loading: sectionsLoading, refetch: refetchSections } = useQuery(GET_SECTIONS, {
    variables: { schoolId, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, search: search || undefined },
    skip: !schoolId || activeTab !== "sections",
  });

  // Mutations
  const [createGrade, { loading: creatingGrade }] = useMutation(CREATE_GRADE, {
    onCompleted: () => {
      toast.success(getTranslation("grade_created_success"));
      createModal.onClose();
      refetchGrades();
    },
    onError: (err) => toast.error(err.message),
  });

  const [updateGrade, { loading: updatingGrade }] = useMutation(UPDATE_GRADE, {
    onCompleted: () => {
      toast.success(getTranslation("grade_updated_success"));
      editModal.onClose();
      refetchGrades();
    },
    onError: (err) => toast.error(err.message),
  });

  const [deleteGradeMutation, { loading: deletingGrade }] = useMutation(DELETE_GRADE, {
    onCompleted: () => {
      toast.success(getTranslation("grade_deleted_success"));
      deleteModal.onClose();
      setDeleteItem(null);
      refetchGrades();
    },
    onError: (err) => toast.error(err.message),
  });

  const [createSemester, { loading: creatingSemester }] = useMutation(CREATE_SEMESTER, {
    onCompleted: () => {
      toast.success(getTranslation("semester_created_success"));
      createModal.onClose();
      refetchSemesters();
    },
    onError: (err) => toast.error(err.message),
  });

  const [updateSemester, { loading: updatingSemester }] = useMutation(UPDATE_SEMESTER, {
    onCompleted: () => {
      toast.success(getTranslation("semester_updated_success"));
      editModal.onClose();
      refetchSemesters();
    },
    onError: (err) => toast.error(err.message),
  });

  const [deleteSemesterMutation, { loading: deletingSemester }] = useMutation(DELETE_SEMESTER, {
    onCompleted: () => {
      toast.success(getTranslation("semester_deleted_success"));
      deleteModal.onClose();
      setDeleteItem(null);
      refetchSemesters();
    },
    onError: (err) => toast.error(err.message),
  });

  const [createSection, { loading: creatingSection }] = useMutation(CREATE_SECTION, {
    onCompleted: () => {
      toast.success(getTranslation("section_created_success"));
      createModal.onClose();
      refetchSections();
    },
    onError: (err) => toast.error(err.message),
  });

  const [updateSection, { loading: updatingSection }] = useMutation(UPDATE_SECTION, {
    onCompleted: () => {
      toast.success(getTranslation("section_updated_success"));
      editModal.onClose();
      refetchSections();
    },
    onError: (err) => toast.error(err.message),
  });

  const [deleteSectionMutation, { loading: deletingSection }] = useMutation(DELETE_SECTION, {
    onCompleted: () => {
      toast.success(getTranslation("section_deleted_success"));
      deleteModal.onClose();
      setDeleteItem(null);
      refetchSections();
    },
    onError: (err) => toast.error(err.message),
  });

  // Get current data based on active tab
  const getCurrentData = () => {
    switch (activeTab) {
      case "grades":
        return gradesData?.grades || { items: [], totalCount: 0, hasMore: false };
      case "semesters":
        return semestersData?.semesters || { items: [], totalCount: 0, hasMore: false };
      case "sections":
        return sectionsData?.sections || { items: [], totalCount: 0, hasMore: false };
      default:
        return { items: [], totalCount: 0, hasMore: false };
    }
  };

  const isLoading = () => {
    switch (activeTab) {
      case "grades": return gradesLoading;
      case "semesters": return semestersLoading;
      case "sections": return sectionsLoading;
      default: return false;
    }
  };

  const handleCreate = useCallback((name: string) => {
    switch (activeTab) {
      case "grades":
        createGrade({ variables: { data: { name, schoolId } } });
        break;
      case "semesters":
        createSemester({ variables: { data: { name, schoolId } } });
        break;
      case "sections":
        createSection({ variables: { data: { name, schoolId } } });
        break;
    }
  }, [activeTab, schoolId, createGrade, createSemester, createSection]);

  const handleUpdate = useCallback((name: string) => {
    if (!selectedItem) return;
    switch (activeTab) {
      case "grades":
        updateGrade({ variables: { id: selectedItem.id, data: { name } } });
        break;
      case "semesters":
        updateSemester({ variables: { id: selectedItem.id, data: { name } } });
        break;
      case "sections":
        updateSection({ variables: { id: selectedItem.id, data: { name } } });
        break;
    }
  }, [activeTab, selectedItem, updateGrade, updateSemester, updateSection]);

  const handleDelete = useCallback(() => {
    if (!deleteItem) return;
    switch (activeTab) {
      case "grades":
        deleteGradeMutation({ variables: { id: deleteItem.id } });
        break;
      case "semesters":
        deleteSemesterMutation({ variables: { id: deleteItem.id } });
        break;
      case "sections":
        deleteSectionMutation({ variables: { id: deleteItem.id } });
        break;
    }
  }, [activeTab, deleteItem, deleteGradeMutation, deleteSemesterMutation, deleteSectionMutation]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
    setPage(1);
    setSearch("");
  }, []);

  const columns: Column<AcademicItem>[] = [
    {
      key: "name",
      label: "name",
      render: (item) => (
        <span className="font-semibold text-gray-800 dark:text-white">
          {item.name}
        </span>
      ),
    },
    {
      key: "createdAt",
      label: "created_at",
      render: (item) => (
        <span className="text-gray-500 dark:text-gray-400 text-sm">
          {new Date(item.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      label: "actions",
      render: (item) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedItem(item);
              editModal.onOpen();
            }}
            className="
              w-9 h-9 rounded-lg
              flex items-center justify-center
              bg-gray-100 dark:bg-white/5
              text-gray-600 dark:text-gray-400
              hover:bg-primary/10 hover:text-primary
              transition-all duration-200
            "
          >
            <EditIcon />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDeleteItem(item);
              deleteModal.onOpen();
            }}
            className="
              w-9 h-9 rounded-lg
              flex items-center justify-center
              bg-gray-100 dark:bg-white/5
              text-gray-600 dark:text-gray-400
              hover:bg-red-500/10 hover:text-red-500
              transition-all duration-200
            "
          >
            <TrashIcon />
          </button>
        </div>
      ),
    },
  ];

  const school = schoolData?.school;
  const currentData = getCurrentData();
  const totalPages = Math.ceil(currentData.totalCount / PAGE_SIZE);

  const tabs = [
    { key: "dashboard", label: getTranslation("school_dashboard") },
    { key: "sections", label: getTranslation("sections") },
    // { key: "grades", label: getTranslation("grades") },
    // { key: "semesters", label: getTranslation("semesters") },
  ];

  const getTabTitle = () => {
    switch (activeTab) {
      case "dashboard": return getTranslation("school_dashboard");
      case "grades": return getTranslation("grades");
      case "semesters": return getTranslation("semesters");
      case "sections": return getTranslation("sections");
      default: return "";
    }
  };

  const getAddButtonText = () => {
    switch (activeTab) {
      case "grades": return getTranslation("add_grade");
      case "semesters": return getTranslation("add_semester");
      case "sections": return getTranslation("add_section");
      default: return "";
    }
  };

  const getEmptyMessage = () => {
    switch (activeTab) {
      case "grades": return "no_grades";
      case "semesters": return "no_semesters";
      case "sections": return "no_sections";
      default: return "no_data_found";
    }
  };

  if (schoolLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  }

  if (!school) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">{getTranslation("school_not_found") || "School not found"}</p>
        <Button className="mt-4" onPress={() => navigate("/schools")}>
          {getTranslation("back_to_schools")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Schools"
        title={school.name}
        neasted={true}
        info="schoolDetailsPageDescription"
      />

      <div className="flex-1 px-6 py-5" style={{ direction: isRTL ? "rtl" : "ltr" }}>
        {/* Back button and school info */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/schools")}
            className={`
              w-10 h-10 rounded-xl
              flex items-center justify-center
              bg-gray-100 dark:bg-white/5
              text-gray-600 dark:text-gray-400
              hover:bg-primary/10 hover:text-primary
              transition-all duration-200
              ${isRTL ? "rotate-180" : ""}
            `}
          >
            <BackIcon />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              {school.name}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {getTranslation("school_number")}: #{school.uniqueId}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key as TabType)}
              className={`
                px-5 py-2.5 rounded-xl
                font-medium text-sm
                whitespace-nowrap
                transition-all duration-200
                ${activeTab === tab.key
                  ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                  : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab Content */}
        {activeTab === "dashboard" && schoolId && (
          <SchoolDashboard schoolId={schoolId} />
        )}

        {/* Sections/Grades/Semesters Tab Content */}
        {activeTab !== "dashboard" && (
          <>
            {/* Actions bar */}
            <div
              className="
                w-full
                bg-white/70 dark:bg-[#1e2330]/80
                backdrop-blur-xl
                rounded-2xl
                border border-gray-200/50 dark:border-gray-700/30
                p-4
                flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between
                mb-6
              "
            >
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
                <AddIcon />
                <span>{getAddButtonText()}</span>
              </Button>

              <SearchInput
                value={search}
                onChange={handleSearchChange}
                placeholder={getTranslation("search")}
                loading={isLoading()}
              />
            </div>

            {/* Header with count */}
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                {getTabTitle()}
              </h2>
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                {currentData.totalCount}
              </span>
            </div>

            {/* Table */}
            <DataTable
              columns={columns}
              data={currentData.items}
              loading={isLoading()}
              emptyMessage={getEmptyMessage()}
              getRowKey={(item) => item.id}
            />

            {/* Pagination */}
            {currentData.totalCount > PAGE_SIZE && (
              <div className="mt-6">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  totalCount={currentData.totalCount}
                  pageSize={PAGE_SIZE}
                  onPageChange={setPage}
                  loading={isLoading()}
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Create Modal */}
      {activeTab !== "dashboard" && (
        <AcademicItemModal
          isOpen={createModal.isOpen}
          onClose={createModal.onClose}
          onSubmit={handleCreate}
          title={getAddButtonText()}
          loading={creatingGrade || creatingSemester || creatingSection}
          type={activeTab as "grades" | "semesters" | "sections"}
        />
      )}

      {/* Edit Modal */}
      {activeTab !== "dashboard" && (
        <AcademicItemModal
          isOpen={editModal.isOpen}
          onClose={() => {
            editModal.onClose();
            setSelectedItem(null);
          }}
          onSubmit={handleUpdate}
          title={getTranslation(`edit_${activeTab.slice(0, -1)}`)}
          initialValue={selectedItem?.name}
          loading={updatingGrade || updatingSemester || updatingSection}
          type={activeTab as "grades" | "semesters" | "sections"}
          isEdit
        />
      )}

      {/* Delete Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => {
          deleteModal.onClose();
          setDeleteItem(null);
        }}
        onConfirm={handleDelete}
        itemName={deleteItem?.name}
        loading={deletingGrade || deletingSemester || deletingSection}
      />
    </div>
  );
};

export default SchoolDetailsPage;

