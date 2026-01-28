import { useState } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Avatar,
  Button,
  Tooltip,
  useDisclosure,
  Chip,
} from "@nextui-org/react";
import { GetUsers } from "../../graphql/users";
import { useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import noPic from "../../assets/students/noPic.svg";
import DarkNoPic from "../../assets/students/no-pic.svg";
import Loading from "../../Components/Loading";
import { useThemeStore } from "../../stores/ThemeStore";
import useTranslationStore from "@/stores/LanguageStore";
import { canAssignAdminToSchool } from "@/utils/permissions";
import AssignSchoolToAdminModal from "./AssignSchoolToAdminModal";
import AssignOrgToAdminModal from "./AssignOrgToAdminModal";
import UpdateAdminModal from "./UpdateAdminModal";

// View icon component
const ViewIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// Edit icon component
const EditIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

type User = {
  id: string;
  name: string;
  email: string;
  imageUrl: string | null;
  roles: {
    name: string;
  };
  schools?: { schoolId: string; name: string }[];
  organisations?: { id: string; name: string }[];
  schoolsCount: number;
  organisationsCount: number;
};

const AdminsTable = ({ searchQuery }: { searchQuery: string }) => {
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();
  const { loading, error, data: usersData, refetch } = useQuery(GetUsers);
  const navigate = useNavigate();

  // Modal states
  const assignSchoolModal = useDisclosure();
  const assignOrgModal = useDisclosure();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const handleViewUser = (userId: string) => {
    navigate(`/settings/admins/${userId}`);
  };

  const handleEditUser = (userId: string) => {
    setSelectedUserId(userId);
    setUpdateModalOpen(true);
  };

  if (loading) {
    return (
      <div
        className="
          w-full p-12
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          flex items-center justify-center
        "
      >
        <Loading />
      </div>
    );
  }

  if (error) console.log(error);

  let users: User[] = usersData?.admin.users || [];

  if (searchQuery) {
    users = users.filter((user) => {
      return (
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.roles.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    });
  }

  const handleAssignSchool = (user: User) => {
    setSelectedUser(user);
    assignSchoolModal.onOpen();
  };

  const handleAssignOrg = (user: User) => {
    setSelectedUser(user);
    assignOrgModal.onOpen();
  };

  const renderSchoolsColumn = (user: User) => {
    const schools = user.schools || [];
    if (schools.length === 0) {
      return <span className="text-gray-400 text-xs">-</span>;
    }
    if (schools.length <= 2) {
      return (
        <div className="flex flex-wrap gap-1 justify-center">
          {schools.map((school) => (
            <Chip
              key={school.schoolId}
              size="sm"
              variant="flat"
              classNames={{
                base: "bg-primary/10 text-primary",
              }}
            >
              {school.name}
            </Chip>
          ))}
        </div>
      );
    }
    return (
      <Tooltip content={schools.map((s) => s.name).join(", ")}>
        <Chip
          size="sm"
          variant="flat"
          classNames={{
            base: "bg-primary/10 text-primary",
          }}
        >
          {schools.length} {getTranslation("schools")}
        </Chip>
      </Tooltip>
    );
  };

  const renderOrganisationsColumn = (user: User) => {
    const organisations = user.organisations || [];
    if (organisations.length === 0) {
      return <span className="text-gray-400 text-xs">-</span>;
    }
    if (organisations.length <= 2) {
      return (
        <div className="flex flex-wrap gap-1 justify-center">
          {organisations.map((org) => (
            <Chip
              key={org.id}
              size="sm"
              variant="flat"
              classNames={{
                base: "bg-purple-500/10 text-purple-500",
              }}
            >
              {org.name}
            </Chip>
          ))}
        </div>
      );
    }
    return (
      <Tooltip content={organisations.map((o) => o.name).join(", ")}>
        <Chip
          size="sm"
          variant="flat"
          classNames={{
            base: "bg-purple-500/10 text-purple-500",
          }}
        >
          {organisations.length} {getTranslation("organisations")}
        </Chip>
      </Tooltip>
    );
  };

  // Render mobile card for a user
  const renderMobileCard = (user: User) => (
    <div
      key={user.id}
      className="
        bg-white/50 dark:bg-[#1e2330]/50
        rounded-xl
        border border-gray-200/50 dark:border-gray-700/30
        p-4
        space-y-3
      "
    >
      {/* Header: Name and Role */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <span className="text-gray-800 dark:text-white text-sm font-semibold block truncate">
            {user.name}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400 block truncate mt-0.5">
            {user.email}
          </span>
        </div>
        <span
          className="
            px-2 py-1
            bg-gradient-to-r from-primary to-emerald-400
            text-white
            text-[10px] font-semibold
            rounded
            shadow-sm shadow-primary/20
            whitespace-nowrap
          "
        >
          {user.roles.name}
        </span>
      </div>

      {/* Stats Row */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-gray-500">{getTranslation("schools")}:</span>
          <span
            className="
              text-[10px] font-bold
              text-gray-600 dark:text-gray-300
              bg-gray-100 dark:bg-gray-700
              px-2 py-0.5 rounded
            "
          >
            {user.schoolsCount}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-gray-500">{getTranslation("organisations")}:</span>
          <span
            className="
              text-[10px] font-bold
              text-gray-600 dark:text-gray-300
              bg-gray-100 dark:bg-gray-700
              px-2 py-0.5 rounded
            "
          >
            {user.organisationsCount}
          </span>
        </div>
      </div>

      {/* Actions Row */}
      <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-gray-100 dark:border-gray-700/50">
        <button
          onClick={() => handleViewUser(user.id)}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-primary/10
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <ViewIcon />
          <span>{getTranslation("view")}</span>
        </button>

        <button
          onClick={() => handleEditUser(user.id)}
          className="
            h-8 px-3 rounded-lg
            flex items-center justify-center gap-1.5
            bg-primary/10
            text-primary text-xs font-medium
            transition-all duration-300
            active:scale-95
          "
        >
          <EditIcon />
          <span>{getTranslation("edit")}</span>
        </button>

        {canAssignAdminToSchool() && (
          <>
            <button
              onClick={() => handleAssignSchool(user)}
              className="
                h-8 px-3 rounded-lg
                bg-primary/10
                text-primary text-xs font-medium
                transition-all duration-300
                active:scale-95
              "
            >
              + {getTranslation("school")}
            </button>

            <button
              onClick={() => handleAssignOrg(user)}
              className="
                h-8 px-3 rounded-lg
                bg-primary/10
                text-primary text-xs font-medium
                transition-all duration-300
                active:scale-95
              "
            >
              + {getTranslation("org")}
            </button>
          </>
        )}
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
        "
        style={{ direction: language === "ar" ? "rtl" : "ltr" }}
      >
        {users.length === 0 ? (
          <div className="py-12 text-center text-gray-500 dark:text-gray-400">
            {getTranslation("no_data_found")}
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {users.map(renderMobileCard)}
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
        "
      >
        <Table
          isHeaderSticky
          classNames={{
            base: "w-full",
            wrapper: "bg-transparent shadow-none p-0",
            table: "min-w-full",
            thead: "[&>tr]:first:rounded-none",
            th: `
              bg-gradient-to-r from-primary/10 to-emerald-400/10
              text-gray-700 dark:text-gray-200
              font-semibold text-sm
              py-4 px-4
              text-start
              first:rounded-none last:rounded-none
            `,
            tr: `
              border-b border-gray-100 dark:border-gray-800
              hover:bg-gray-50/50 dark:hover:bg-white/5
              transition-colors duration-200
            `,
            td: "py-4 px-4",
          }}
          style={{ direction: language === "ar" ? "rtl" : "ltr" }}
        >
          <TableHeader>
            <TableColumn>{getTranslation("username")}</TableColumn>
            <TableColumn>{getTranslation("email")}</TableColumn>
            <TableColumn>{getTranslation("roleName")}</TableColumn>
            <TableColumn>{getTranslation("schools")}</TableColumn>
            <TableColumn>{getTranslation("organisations")}</TableColumn>
            <TableColumn className="w-[220px] text-center">
              {getTranslation("actions")}
            </TableColumn>
          </TableHeader>
          <TableBody
            emptyContent={
              <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                {getTranslation("no_data_found")}
              </div>
            }
          >
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <span className="font-semibold text-gray-800 dark:text-white">
                    {user.name}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {user.email}
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className="
                      px-3 py-1.5
                      bg-gradient-to-r from-primary to-emerald-400
                      text-white
                      text-xs font-semibold
                      rounded-lg
                      shadow-sm shadow-primary/20
                    "
                  >
                    {user.roles.name}
                  </span>
                </TableCell>
                <TableCell><span className="text-xs font-bold
                        text-gray-600 dark:text-gray-300
                        bg-gray-100 dark:bg-gray-700
                        px-3 py-1.5 rounded-lg">{user.schoolsCount}</span></TableCell>
                <TableCell><span className="text-xs font-bold
                        text-gray-600 dark:text-gray-300
                        bg-gray-100 dark:bg-gray-700
                        px-3 py-1.5 rounded-lg">{user.organisationsCount}</span></TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Tooltip className="rounded-md" content={getTranslation("view")}>
                      <Button
                        isIconOnly
                        size="sm"
                        onPress={() => handleViewUser(user.id)}
                        className="
                          w-9 h-9 min-w-0
                           bg-primary/10 text-primary
                          hover:bg-primary/20
                          rounded-lg
                          transition-all duration-300
                        "
                      >
                        <ViewIcon />
                      </Button>
                    </Tooltip>
                    <Tooltip className="rounded-md" content={getTranslation("edit")}>
                      <Button
                        isIconOnly
                        size="sm"
                        onPress={() => handleEditUser(user.id)}
                        className="
                          w-9 h-9 min-w-0
                          bg-primary/10 text-primary
                          hover:bg-primary/20
                          rounded-lg
                          transition-all duration-300
                        "
                      >
                        <EditIcon />
                      </Button>
                    </Tooltip>

                    {canAssignAdminToSchool() && (
                      <>
                        <Tooltip className="rounded-md" content={getTranslation("assign_school")}>
                          <Button
                            size="sm"
                            onPress={() => handleAssignSchool(user)}
                            className="
                              h-8 px-3 min-w-0
                              bg-primary/10 text-primary
                              hover:bg-primary/20
                              rounded-lg
                              text-xs font-medium
                              transition-all duration-300
                            "
                          >
                            + {getTranslation("school")}
                          </Button>
                        </Tooltip>

                        <Tooltip className="rounded-md" content={getTranslation("assign_organisation")}>
                          <Button
                            size="sm"
                            onPress={() => handleAssignOrg(user)}
                            className="
                              h-8 px-3 min-w-0
                              bg-primary/10 text-primary
                              hover:bg-primary/20
                              rounded-lg
                              text-xs font-medium
                              transition-all duration-300
                            "
                          >
                            + {getTranslation("org")}
                          </Button>
                        </Tooltip>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Assign School Modal */}
      {selectedUser && (
        <AssignSchoolToAdminModal
          isOpen={assignSchoolModal.isOpen}
          onClose={assignSchoolModal.onClose}
          user={selectedUser}
          onSuccess={refetch}
        />
      )}

      {/* Assign Organisation Modal */}
      {selectedUser && (
        <AssignOrgToAdminModal
          isOpen={assignOrgModal.isOpen}
          onClose={assignOrgModal.onClose}
          user={selectedUser}
          onSuccess={refetch}
        />
      )}

      {/* Update Admin Modal */}
      <UpdateAdminModal
        isOpen={updateModalOpen}
        onClose={() => {
          setUpdateModalOpen(false);
          setSelectedUserId(null);
        }}
        userId={selectedUserId}
        onSuccess={refetch}
      />
    </>
  );
};

export default AdminsTable;
