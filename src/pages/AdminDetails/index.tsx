import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@apollo/client";
import { toast } from "sonner";
import { Button, useDisclosure } from "@nextui-org/react";
import ControlCard from "@/Components/ControlCard";
import Loading from "@/Components/Loading";
import useTranslationStore from "@/stores/LanguageStore";
import { getUser, GetUsers } from "@/graphql/users";
import {
  REMOVE_ADMIN_FROM_SCHOOL,
  REMOVE_ADMIN_FROM_ORGANISATION,
} from "@/graphql/organisations";
import { ConfirmDeleteModal } from "@/Components/shared";

// Icons
const BackIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const UserIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);

const SchoolIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
    />
  </svg>
);

const OrgIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
    />
  </svg>
);

const TrashIcon = () => (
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
      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
    />
  </svg>
);

const EmailIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
    />
  </svg>
);

type TabType = "schools" | "organisations";

type School = {
  schoolId: string;
  name: string;
};

type Organisation = {
  id: string;
  name: string;
};

const AdminDetailsPage = () => {
  const { id: adminId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // State
  const [activeTab, setActiveTab] = useState<TabType>("schools");
  const [deleteItem, setDeleteItem] = useState<{
    type: "school" | "organisation";
    id: string;
    name: string;
  } | null>(null);

  // Modal controls
  const deleteModal = useDisclosure();

  // Query admin details
  const {
    data: adminData,
    loading: adminLoading,
    refetch,
  } = useQuery(getUser, {
    variables: { userId: adminId },
    skip: !adminId,
    fetchPolicy: "cache-and-network",
  });

  // Mutations
  const [removeFromSchool, { loading: removingSchool }] = useMutation(
    REMOVE_ADMIN_FROM_SCHOOL,
    {
      refetchQueries: [{ query: getUser, variables: { userId: adminId } }, { query: GetUsers }],
      onCompleted: () => {
        toast.success(
          getTranslation("admin_removed_from_school") ||
            "Admin removed from school successfully"
        );
        deleteModal.onClose();
        setDeleteItem(null);
      },
      onError: (err) => toast.error(err.message),
    }
  );

  const [removeFromOrganisation, { loading: removingOrg }] = useMutation(
    REMOVE_ADMIN_FROM_ORGANISATION,
    {
      refetchQueries: [{ query: getUser, variables: { userId: adminId } }, { query: GetUsers }],
      onCompleted: () => {
        toast.success(
          getTranslation("admin_removed_from_organisation") ||
            "Admin removed from organisation successfully"
        );
        deleteModal.onClose();
        setDeleteItem(null);
      },
      onError: (err) => toast.error(err.message),
    }
  );

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  const handleRemoveSchool = (school: School) => {
    setDeleteItem({
      type: "school",
      id: school.schoolId,
      name: school.name,
    });
    deleteModal.onOpen();
  };

  const handleRemoveOrganisation = (org: Organisation) => {
    setDeleteItem({
      type: "organisation",
      id: org.id,
      name: org.name,
    });
    deleteModal.onOpen();
  };

  const handleConfirmDelete = () => {
    if (!deleteItem || !adminId) return;

    if (deleteItem.type === "school") {
      removeFromSchool({
        variables: {
          adminId,
          schoolId: deleteItem.id,
        },
      });
    } else {
      removeFromOrganisation({
        variables: {
          adminId,
          organisationId: deleteItem.id,
        },
      });
    }
  };

  const admin = adminData?.user;

  const tabs = [
    {
      key: "schools",
      label: getTranslation("schools"),
      icon: <SchoolIcon />,
      count: admin?.schools?.length || 0,
    },
    {
      key: "organisations",
      label: getTranslation("organisations"),
      icon: <OrgIcon />,
      count: admin?.organisations?.length || 0,
    },
  ];

  if (adminLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">
          {getTranslation("admin_not_found") || "Admin not found"}
        </p>
        <Button className="mt-4" onPress={() => navigate("/settings")}>
          {getTranslation("back_to_settings") || "Back to Settings"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Settings"
        title={admin.name}
        neasted={true}
        info="adminDetailsPageDescription"
      />

      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Back button and admin info */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/settings")}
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

          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center text-primary">
              <UserIcon />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                {admin.name}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                  <EmailIcon />
                  {admin.email}
                </span>
                {admin.roles?.name && (
                  <span className="text-xs font-bold text-white bg-gradient-to-r from-primary to-emerald-400 px-3 py-1 rounded-lg shadow-sm">
                    {admin.roles.name}
                  </span>
                )}
              </div>
            </div>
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
                flex items-center gap-2
                ${
                  activeTab === tab.key
                    ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                    : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                }
              `}
            >
              {tab.icon}
              {tab.label}
              <span
                className={`
                  text-xs font-bold px-2 py-0.5 rounded-full
                  ${
                    activeTab === tab.key
                      ? "bg-white/20 text-white"
                      : "bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-400"
                  }
                `}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Schools Tab Content */}
        {activeTab === "schools" && (
          <div
            className="
              w-full
              bg-white/70 dark:bg-[#1e2330]/80
              backdrop-blur-xl
              rounded-2xl
              border border-gray-200/50 dark:border-gray-700/30
              overflow-hidden
            "
          >
            {admin.schools?.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                  <SchoolIcon />
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-medium">
                  {getTranslation("no_schools_assigned") ||
                    "No schools assigned to this admin"}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {admin.schools?.map((school: School) => (
                  <div
                    key={school.schoolId}
                    className="
                      flex items-center justify-between
                      px-6 py-4
                      hover:bg-gray-50/50 dark:hover:bg-white/5
                      transition-colors duration-200
                    "
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="
                          w-12 h-12 rounded-xl
                          bg-gradient-to-br from-primary/10 to-emerald-400/10
                          flex items-center justify-center
                          text-primary
                        "
                      >
                        <SchoolIcon />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {school.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {getTranslation("school")}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveSchool(school)}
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
                ))}
              </div>
            )}
          </div>
        )}

        {/* Organisations Tab Content */}
        {activeTab === "organisations" && (
          <div
            className="
              w-full
              bg-white/70 dark:bg-[#1e2330]/80
              backdrop-blur-xl
              rounded-2xl
              border border-gray-200/50 dark:border-gray-700/30
              overflow-hidden
            "
          >
            {admin.organisations?.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
                  <OrgIcon />
                </div>
                <p className="text-gray-500 dark:text-gray-400 font-medium">
                  {getTranslation("no_organisations_assigned") ||
                    "No organisations assigned to this admin"}
                </p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {admin.organisations?.map((org: Organisation) => (
                  <div
                    key={org.id}
                    className="
                      flex items-center justify-between
                      px-6 py-4
                      hover:bg-gray-50/50 dark:hover:bg-white/5
                      transition-colors duration-200
                    "
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="
                          w-12 h-12 rounded-xl
                          bg-gradient-to-br from-purple-500/10 to-purple-600/10
                          flex items-center justify-center
                          text-purple-500
                        "
                      >
                        <OrgIcon />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {org.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {getTranslation("organisation")}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveOrganisation(org)}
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
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => {
          deleteModal.onClose();
          setDeleteItem(null);
        }}
        onConfirm={handleConfirmDelete}
        itemName={deleteItem?.name}
        loading={removingSchool || removingOrg}
        title={
          deleteItem?.type === "school"
            ? getTranslation("remove_school_from_admin") ||
              "Remove School from Admin"
            : getTranslation("remove_organisation_from_admin") ||
              "Remove Organisation from Admin"
        }
        description={
          deleteItem?.type === "school"
            ? getTranslation("confirm_remove_school_from_admin") ||
              "Are you sure you want to remove this school from the admin?"
            : getTranslation("confirm_remove_org_from_admin") ||
              "Are you sure you want to remove this organisation from the admin?"
        }
      />
    </div>
  );
};

export default AdminDetailsPage;
