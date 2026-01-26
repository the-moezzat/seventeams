import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Button,
} from "@nextui-org/react";
import { GetRolesWithPermessions } from "../../graphql/role";
import { useQuery } from "@apollo/client";
import Loading from "../../Components/Loading";
import useTranslationStore from "@/stores/LanguageStore";

// Permission badge component
const PermissionBadge = ({ label }: { label: string }) => (
  <span
    className="
      inline-flex items-center
      px-2.5 py-1
      text-xs font-medium
      bg-primary/10 text-primary
      rounded-lg
      whitespace-nowrap
    "
  >
    {label}
  </span>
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

type RolesTablesProps = {
  searchQuery: string;
  onEditRole: (roleId: string) => void;
};

const RolesTable = ({ searchQuery, onEditRole }: RolesTablesProps) => {
  const { language, getTranslation } = useTranslationStore();
  const { loading, error, data: rolesData } = useQuery(GetRolesWithPermessions);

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

  if (error) {
    console.log(error);
    return null;
  }

  // Filter roles based on search query
  const roles = rolesData?.admin?.roles?.filter((role: any) =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  // Helper function to get active permissions for a role
  const getActivePermissions = (role: any) => {
    const permissions: { key: string; label: string }[] = [];
    
    // Organisation permissions
    if (role.canAccessOrganisation) permissions.push({ key: "canAccessOrganisation", label: getTranslation("canAccessOrganisation") });
    if (role.canCreateOrganisation) permissions.push({ key: "canCreateOrganisation", label: getTranslation("canCreateOrganisation") });
    if (role.canUpdateOrganisation) permissions.push({ key: "canUpdateOrganisation", label: getTranslation("canUpdateOrganisation") });
    
    // School permissions
    if (role.isSchoolAccess) permissions.push({ key: "isSchoolAccess", label: getTranslation("schoolControl") });
    if (role.canCreateSchool) permissions.push({ key: "canCreateSchool", label: getTranslation("canCreateSchool") });
    if (role.canUpdateSchool) permissions.push({ key: "canUpdateSchool", label: getTranslation("canUpdateSchool") });
    
    // Student permissions
    if (role.isStudentsAccess) permissions.push({ key: "isStudentsAccess", label: getTranslation("studentControl") });
    if (role.canCreateStudent) permissions.push({ key: "canCreateStudent", label: getTranslation("canCreateStudent") });
    if (role.canUpdateStudent) permissions.push({ key: "canUpdateStudent", label: getTranslation("canUpdateStudent") });
    
    // System permissions
    if (role.isDashboardAccess) permissions.push({ key: "isDashboardAccess", label: getTranslation("dashboardControl") });
    if (role.isLogsAccess) permissions.push({ key: "isLogsAccess", label: getTranslation("logsControl") });
    if (role.isRolesAccess) permissions.push({ key: "isRolesAccess", label: getTranslation("roleControl") });
    if (role.isUsersAccess) permissions.push({ key: "isUsersAccess", label: getTranslation("adminControl") });
    
    // Content permissions
    if (role.isDevicesAccess) permissions.push({ key: "isDevicesAccess", label: getTranslation("deviceControl") });
    if (role.isCoursesAccsess) permissions.push({ key: "isCoursesAccsess", label: getTranslation("showCoursesSection") });
    if (role.isLibraryAccess) permissions.push({ key: "isLibraryAccess", label: getTranslation("mediaControl") });
    if (role.isReportsAccess) permissions.push({ key: "isReportsAccess", label: getTranslation("reportControl") });
    if (role.isCertificatesAccess) permissions.push({ key: "isCertificatesAccess", label: getTranslation("certificateControl") });
    
    return permissions;
  };

  return (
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
            py-4 px-6
            first:rounded-none last:rounded-none
          `,
          tr: `
            border-b border-gray-100 dark:border-gray-800
            hover:bg-gray-50/50 dark:hover:bg-white/5
            transition-colors duration-200
          `,
          td: "py-4 px-6",
        }}
        style={{
          direction: language === "ar" ? "rtl" : "ltr",
        }}
      >
        <TableHeader>
          <TableColumn className="w-[180px]">
            {getTranslation("roleName")}
          </TableColumn>
          <TableColumn>{getTranslation("roleDescription")}</TableColumn>
          <TableColumn className="w-[100px] text-center">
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
          {roles.map((role: any) => {
            const activePermissions = getActivePermissions(role);
            
            return (
              <TableRow key={role.id}>
                <TableCell>
                  <div className="flex items-center">
                    <span
                      className="
                        px-3 py-1.5
                        bg-gradient-to-r from-primary to-emerald-400
                        text-white
                        text-sm font-semibold
                        rounded-lg
                        shadow-sm shadow-primary/20
                      "
                    >
                      {role.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {activePermissions.length > 0 ? (
                      activePermissions.map((perm) => (
                        <PermissionBadge key={perm.key} label={perm.label} />
                      ))
                    ) : (
                      <span className="text-sm text-gray-400 dark:text-gray-500">
                        {getTranslation("no_data_found")}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center">
                    <Button
                      isIconOnly
                      size="sm"
                      className="
                        w-9 h-9 min-w-0
                        bg-gray-100 dark:bg-white/10
                        hover:bg-primary/10 dark:hover:bg-primary/20
                        text-gray-600 dark:text-gray-300
                        hover:text-primary
                        rounded-xl
                        transition-all duration-300
                      "
                      onPress={() => onEditRole(role.id)}
                    >
                      <EditIcon />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default RolesTable;
