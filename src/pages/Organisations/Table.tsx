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
  Tooltip,
  Spinner,
} from "@nextui-org/react";
import { useQuery, useMutation } from "@apollo/client";
import {
  GET_ORGANISATIONS_PAGINATED,
  DELETE_ORGANISATION,
} from "@/graphql/organisations";
import { Link, useNavigate } from "react-router-dom";
import useTranslationStore from "@/stores/LanguageStore";
import { useThemeStore } from "@/stores/ThemeStore";
import {
  canUpdateOrganisation,
  canDeleteOrganisation,
  canAssignAdminToSchool,
} from "@/utils/permissions";
import EditOrganisationModal from "./EditOrganisationModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import AddSchoolToOrgModal from "./AddSchoolToOrgModal";
import AddAdminToOrgModal from "./AddAdminToOrgModal";
import { toast } from "sonner";
import { ViewIcon } from "@/Components/shared";

// Icons
import EditIcon from "@/assets/schools/Edit/Edit_Pencil_Line_01.svg";
import LightEditIcon from "@/assets/schools/dark/Edit_Pencil_Line_01.svg";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";

type OrganisationsTableProps = {
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  setTotalCount: (count: number) => void;
  setHasMore: (hasMore: boolean) => void;
  setIsLoading: (loading: boolean) => void;
};

type Organisation = {
  id: string;
  name: string;
  createdAt: string;
  deletedAt?: string | null;
  schools: { schoolId: string; name: string }[];
  admins: { id: string; name: string; email: string }[];
};

const OrganisationsTable = ({
  searchQuery,
  currentPage,
  itemsPerPage,
  setTotalCount,
  setHasMore,
  setIsLoading,
}: OrganisationsTableProps) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();
  const navigate = useNavigate();

  // Calculate skip based on current page
  const skip = (currentPage - 1) * itemsPerPage;

  const { data, loading, error, refetch } = useQuery(
    GET_ORGANISATIONS_PAGINATED,
    {
      variables: {
        skip,
        take: itemsPerPage,
        search: searchQuery || undefined,
        includeDeleted: false,
      },
      fetchPolicy: "cache-and-network",
    }
  );

  // Modal states
  const [selectedOrg, setSelectedOrg] = useState<Organisation | null>(null);
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();
  const addSchoolModal = useDisclosure();
  const addAdminModal = useDisclosure();

  // Delete mutation
  const [deleteOrganisation, { loading: deleteLoading }] = useMutation(
    DELETE_ORGANISATION,
    {
      onCompleted: () => {
        toast.success(getTranslation("organisation_deleted_success"));
        refetch();
        deleteModal.onClose();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }
  );

  // Update parent state when data changes
  useEffect(() => {
    if (data?.organisations) {
      setTotalCount(data.organisations.totalCount || 0);
      setHasMore(data.organisations.hasMore || false);
    }
  }, [data, setTotalCount, setHasMore]);

  useEffect(() => {
    setIsLoading(loading);
  }, [loading, setIsLoading]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleEdit = (org: Organisation) => {
    setSelectedOrg(org);
    editModal.onOpen();
  };

  const handleDelete = (org: Organisation) => {
    setSelectedOrg(org);
    deleteModal.onOpen();
  };

  const handleAddSchool = (org: Organisation) => {
    setSelectedOrg(org);
    addSchoolModal.onOpen();
  };

  const handleAddAdmin = (org: Organisation) => {
    setSelectedOrg(org);
    addAdminModal.onOpen();
  };

  const confirmDelete = () => {
    if (selectedOrg) {
      deleteOrganisation({ variables: { id: selectedOrg.id } });
    }
  };

  const columns = [
    { key: "name", label: getTranslation("organisation_name") },
    { key: "schools", label: getTranslation("schools_count") },
    { key: "admins", label: getTranslation("admins_count") },
    { key: "created", label: getTranslation("created_at") },
    { key: "actions", label: getTranslation("actions") },
  ];

  // Get organisations from paginated response
  const organisations: Organisation[] = data?.organisations?.items || [];

  if (error) {
    console.error(error);
    return (
      <div className="text-red-500 py-8 text-center">
        {getTranslation("error_loading_data")}
      </div>
    );
  }

  return (
    <>
      <div
        className="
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
              py-5 text-center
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
                <p className="text-sm font-medium">
                  {getTranslation("no_organisations")}
                </p>
              </div>
            }
          >
            {organisations.map((org) => (
              <TableRow key={org.id}>
                {/* Name */}
                <TableCell>
                  <Link
                    to={`/organisations/${org.id}`}
                    className="
                      text-gray-800 dark:text-white text-sm font-semibold
                      hover:text-primary transition-colors duration-200
                    "
                  >
                    {org.name}
                  </Link>
                </TableCell>

                {/* Schools Count */}
                <TableCell>
                  <div className="flex items-center justify-center">
                    <span
                      className="
                        text-xs font-bold
                        text-primary
                        bg-gradient-to-r from-primary/10 to-emerald-500/10
                        px-3 py-1.5 rounded-lg
                        border border-primary/20
                      "
                    >
                      {org.schools?.length || 0}
                    </span>
                  </div>
                </TableCell>

                {/* Admins Count */}
                <TableCell>
                  <div className="flex items-center justify-center">
                    <span
                      className="
                        text-xs font-bold
                        text-gray-600 dark:text-gray-300
                        bg-gray-100 dark:bg-gray-700
                        px-3 py-1.5 rounded-lg
                      "
                    >
                      {org.admins?.length || 0}
                    </span>
                  </div>
                </TableCell>

                {/* Created At */}
                <TableCell>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {formatDate(org.createdAt)}
                  </span>
                </TableCell>

                {/* Actions */}
                <TableCell>
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {/* View Button */}
                    <Tooltip className="rounded-md" content={getTranslation("view_details")}>
                      <button
                        onClick={() => navigate(`/organisations/${org.id}`)}
                        className="
                          w-9 h-9 rounded-xl
                          flex items-center justify-center
                          bg-gradient-to-br from-primary/10 to-emerald-400/10
                          dark:from-primary/20 dark:to-emerald-400/20
                          hover:from-primary/30 hover:to-emerald-400/30
                          border border-primary/20 dark:border-primary/30
                          hover:border-primary/50
                          text-primary
                          transition-all duration-300
                          hover:scale-110
                        "
                      >
                        <ViewIcon className="w-4 h-4" />
                      </button>
                    </Tooltip>

                    {canUpdateOrganisation() && (
                      <Tooltip className="rounded-md" content={getTranslation("edit")}>
                        <button
                          onClick={() => handleEdit(org)}
                          className="
                            w-9 h-9 rounded-xl
                            flex items-center justify-center
                            bg-gradient-to-br from-primary/10 to-emerald-400/10
                            dark:from-primary/20 dark:to-emerald-400/20
                            hover:from-primary/30 hover:to-emerald-400/30
                            border border-primary/20 dark:border-primary/30
                            hover:border-primary/50
                            text-primary
                            transition-all duration-300
                            hover:scale-110
                          "
                        >
                          <CiEdit className="text-xl" />
                        </button>
                      </Tooltip>
                    )}

                    {canAssignAdminToSchool() && (
                      <>
                        <Tooltip className="rounded-md" content={getTranslation("add_school")}>
                          <Button
                            size="sm"
                            className="
                              h-8 px-3 text-xs font-semibold
                              bg-primary/10 hover:bg-primary/20
                              text-primary
                              rounded-lg
                              transition-all duration-300
                            "
                            onPress={() => handleAddSchool(org)}
                          >
                            + {getTranslation("school")}
                          </Button>
                        </Tooltip>

                        <Tooltip className="rounded-md" content={getTranslation("add_admin")}>
                          <Button
                            size="sm"
                            className="
                              h-8 px-3 text-xs font-semibold
                              bg-primary/10 hover:bg-primary/20
                              text-primary
                              rounded-lg
                              transition-all duration-300
                            "
                            onPress={() => handleAddAdmin(org)}
                          >
                            + {getTranslation("admin")}
                          </Button>
                        </Tooltip>
                      </>
                    )}

                    {canDeleteOrganisation() && (
                      <Tooltip className="rounded-md" content={getTranslation("delete")}>
                        <Button
                          size="sm"
                          className="
                            w-9 h-9 rounded-xl
                            flex items-center justify-center
                            bg-red-500/10 hover:bg-red-500/20
                            text-red-500
              
                            transition-all duration-300
                            hover:scale-110
                            p-0
                            min-w-9 min-h-9
                          "
                          onPress={() => handleDelete(org)}
                        >
                          <MdDeleteOutline className="text-lg" />
                        </Button>
                      </Tooltip>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Edit Modal */}
      {selectedOrg && (
        <EditOrganisationModal
          isOpen={editModal.isOpen}
          onClose={editModal.onClose}
          organisation={selectedOrg}
          onSuccess={refetch}
        />
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        onConfirm={confirmDelete}
        isLoading={deleteLoading}
        itemName={selectedOrg?.name || ""}
        itemType="organisation"
      />

      {/* Add School Modal */}
      {selectedOrg && (
        <AddSchoolToOrgModal
          isOpen={addSchoolModal.isOpen}
          onClose={addSchoolModal.onClose}
          organisation={selectedOrg}
          onSuccess={refetch}
        />
      )}

      {/* Add Admin Modal */}
      {selectedOrg && (
        <AddAdminToOrgModal
          isOpen={addAdminModal.isOpen}
          onClose={addAdminModal.onClose}
          organisation={selectedOrg}
          onSuccess={refetch}
        />
      )}
    </>
  );
};

export default OrganisationsTable;
