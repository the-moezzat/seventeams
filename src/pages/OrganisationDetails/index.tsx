import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { toast } from "sonner";
import { useDisclosure } from "@nextui-org/react";
import ControlCard from "@/Components/ControlCard";
import Loading from "@/Components/Loading";
import useTranslationStore from "@/stores/LanguageStore";
import { canAssignAdminToSchool } from "@/utils/permissions";
import { GET_ORGANISATION, REMOVE_ADMIN_FROM_ORGANISATION, REMOVE_SCHOOL_FROM_ORGANISATION, REMOVE_USER_FROM_ORGANISATION } from "@/graphql/organisations";
import AddSchoolToOrgModal from "@/pages/Organisations/AddSchoolToOrgModal";
import AddAdminToOrgModal from "@/pages/Organisations/AddAdminToOrgModal";
import { ConfirmDeleteModal } from "@/Components/shared";

// ============ TYPES ============
type School = {
  schoolId: string;
  name: string;
  uniqueId: string;
  imageUrl?: string;
};

type Admin = {
  id: string;
  name: string;
  email: string;
};

type User = {
  id: string;
  name: string;
  email: string;
};

type Organisation = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
  schools: School[];
  admins: Admin[];
  users: User[];
};

type TabType = "admins" | "schools";

// ============ ICONS ============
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

const TrashIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
    />
  </svg>
);

const AdminsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
    />
  </svg>
);

const SchoolsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
    />
  </svg>
);

// ============ LIST ITEM COMPONENT ============
type ListItemProps = {
  title: string;
  subtitle?: string;
  onRemove?: () => void;
  canRemove?: boolean;
  isRTL?: boolean;
};

const ListItem = ({ title, subtitle, onRemove, canRemove, isRTL }: ListItemProps) => (
  <div
    className={`
      flex items-center justify-between
      p-4 rounded-xl
      bg-white/50 dark:bg-[#252b3b]/50
      border border-gray-100 dark:border-gray-700/50
      hover:bg-white dark:hover:bg-[#252b3b]
      hover:shadow-md
      transition-all duration-200
    `}
    style={{ direction: isRTL ? "rtl" : "ltr" }}
  >
    <div className="flex-1 min-w-0">
      <h4 className="font-semibold text-gray-800 dark:text-white text-sm truncate">
        {title}
      </h4>
      {subtitle && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
          {subtitle}
        </p>
      )}
    </div>
    {canRemove && onRemove && (
      <button
        onClick={onRemove}
        className={`
          w-9 h-9 rounded-lg
          flex items-center justify-center
          bg-red-50 dark:bg-red-500/10
          text-red-500 dark:text-red-400
          hover:bg-red-100 dark:hover:bg-red-500/20
          hover:scale-110
          transition-all duration-200
          ${isRTL ? "mr-3" : "ml-3"}
        `}
      >
        <TrashIcon />
      </button>
    )}
  </div>
);

// ============ EMPTY STATE COMPONENT ============
type EmptyStateProps = {
  icon: React.ReactNode;
  message: string;
};

const EmptyState = ({ icon, message }: EmptyStateProps) => (
  <div className="py-16 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500">
    <div className="w-16 h-16 mb-4 opacity-40">{icon}</div>
    <p className="text-sm font-medium">{message}</p>
  </div>
);

// ============ MAIN COMPONENT ============
const OrganisationDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // State
  const [activeTab, setActiveTab] = useState<TabType>("admins");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  // Modal controls
  const addAdminModal = useDisclosure();
  const addSchoolModal = useDisclosure();
  const removeAdminModal = useDisclosure();
  const removeSchoolModal = useDisclosure();

  // Query
  const { data, loading, error, refetch } = useQuery(GET_ORGANISATION, {
    variables: { id },
    skip: !id,
  });

  // Mutations
  const [removeUser, { loading: removingUser }] = useMutation(REMOVE_USER_FROM_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation("admin_removed_from_organisation"));
      removeAdminModal.onClose();
      setSelectedUser(null);
      refetch();
    },
    onError: (err) => toast.error(err.message),
  });

  const [removeSchool, { loading: removingSchool }] = useMutation(REMOVE_SCHOOL_FROM_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation("school_removed_from_organisation"));
      removeSchoolModal.onClose();
      setSelectedSchool(null);
      refetch();
    },
    onError: (err) => toast.error(err.message),
  });

  // Handlers
  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  const handleRemoveAdmin = useCallback(() => {
    if (selectedUser && id) {
      removeUser({
        variables: {
          organisationId: id,
          userId: selectedUser.id,
        },
      });
    }
  }, [selectedUser, id, removeUser]);

  const handleRemoveSchool = useCallback(() => {
    if (selectedSchool && id) {
      removeSchool({
        variables: {
          organisationId: id,
          schoolId: selectedSchool.schoolId,
        },
      });
    }
  }, [selectedSchool, id, removeSchool]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Loading & Error states
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500">{getTranslation("error_loading_data")}</p>
        <button
          onClick={() => navigate("/organisations")}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
        >
          {getTranslation("back_to_organisations") || "Back to Organisations"}
        </button>
      </div>
    );
  }

  const organisation: Organisation = data?.organisation;

  if (!organisation) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">{getTranslation("organisation_not_found")}</p>
        <button
          onClick={() => navigate("/organisations")}
          className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
        >
          {getTranslation("back_to_organisations") || "Back to Organisations"}
        </button>
      </div>
    );
  }

  const tabs = [
    { key: "admins", label: getTranslation("admins") || "Admins", icon: <AdminsIcon /> },
    { key: "schools", label: getTranslation("schools") || "Schools", icon: <SchoolsIcon /> },
  ];

  const getAddButtonText = () => {
    switch (activeTab) {
      case "admins":
        return getTranslation("add_admin") || "Add Admin";
      case "schools":
        return getTranslation("add_school") || "Add School";
      default:
        return "";
    }
  };

  const handleAddClick = () => {
    switch (activeTab) {
      case "admins":
        addAdminModal.onOpen();
        break;
      case "schools":
        addSchoolModal.onOpen();
        break;
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Settings"
        title={getTranslation("organisation_details") || "Organisation Details"}
        neasted={true}
        info="organisationDetailsPageDescription"
      />

      <div className="flex-1 px-6 py-5" style={{ direction: isRTL ? "rtl" : "ltr" }}>
        {/* Back button and organisation info */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/organisations")}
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
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              {organisation.name}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-4 mt-1 flex-wrap">
              <span>
                {getTranslation("created_at")}: {formatDate(organisation.createdAt)}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                {organisation.admins?.length || 0} {getTranslation("admins")}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                {organisation.schools?.length || 0} {getTranslation("schools")}
              </span>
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
                flex items-center gap-2
                transition-all duration-200
                ${activeTab === tab.key
                  ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                  : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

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
          {canAssignAdminToSchool() && (
            <button
              onClick={handleAddClick}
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
                flex items-center justify-center
              "
            >
              <AddIcon />
              <span>{getAddButtonText()}</span>
            </button>
          )}

          {/* Header with count */}
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">
              {activeTab === "admins" ? getTranslation("admins") : getTranslation("schools")}
            </h2>
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {activeTab === "admins"
                ? organisation.admins?.length || 0
                : organisation.schools?.length || 0}
            </span>
          </div>
        </div>

        {/* Content */}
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
          {activeTab === "admins" && (
            <>
              {organisation.users?.length === 0 ? (
                <EmptyState
                  icon={<AdminsIcon />}
                  message={getTranslation("no_admins_in_organisation") || "No admins in this organisation"}
                />
              ) : (
                <div className="space-y-3">
                  {organisation.users?.map((user) => (
                    <ListItem
                      key={user.id}
                      title={user.name}
                      subtitle={user.email}
                      canRemove={canAssignAdminToSchool()}
                      onRemove={() => {
                        setSelectedUser(user);
                        removeAdminModal.onOpen();
                      }}
                      isRTL={isRTL}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === "schools" && (
            <>
              {organisation.schools?.length === 0 ? (
                <EmptyState
                  icon={<SchoolsIcon />}
                  message={getTranslation("no_schools_in_organisation") || "No schools in this organisation"}
                />
              ) : (
                <div className="space-y-3">
                  {organisation.schools?.map((school) => (
                    <ListItem
                      key={school.schoolId}
                      title={school.name}
                      subtitle={`#${school.uniqueId}`}
                      canRemove={canAssignAdminToSchool()}
                      onRemove={() => {
                        setSelectedSchool(school);
                        removeSchoolModal.onOpen();
                      }}
                      isRTL={isRTL}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <AddAdminToOrgModal
        isOpen={addAdminModal.isOpen}
        onClose={addAdminModal.onClose}
        organisation={organisation}
        onSuccess={refetch}
      />

      <AddSchoolToOrgModal
        isOpen={addSchoolModal.isOpen}
        onClose={addSchoolModal.onClose}
        organisation={organisation}
        onSuccess={refetch}
      />

      <ConfirmDeleteModal
        isOpen={removeAdminModal.isOpen}
        onClose={() => {
          removeAdminModal.onClose();
          setSelectedUser(null);
        }}
        onConfirm={handleRemoveAdmin}
        itemName={selectedUser?.name}
        loading={removingUser}
      />

      <ConfirmDeleteModal
        isOpen={removeSchoolModal.isOpen}
        onClose={() => {
          removeSchoolModal.onClose();
          setSelectedSchool(null);
        }}
        onConfirm={handleRemoveSchool}
        itemName={selectedSchool?.name}
        loading={removingSchool}
      />
    </div>
  );
};

export default OrganisationDetailsPage;
