import { useState, useRef, useEffect } from "react";
import ControlCard from "../../Components/ControlCard";
import { Button } from "@nextui-org/react";
import RolesSection from "../../Components/RoleSection";
import {
  GetRolesWithPermessions,
  updateRole,
  getRole,
} from "../../graphql/role";
import { useMutation, useQuery } from "@apollo/client";
import Loading from "../../Components/Loading";
import { toast } from "sonner";
import { useParams } from "react-router-dom";
import useTranslationStore from "@/stores/LanguageStore";

const UpdateRolePage = () => {
  const { language, getTranslation } = useTranslationStore();
  const isArabic = language === "ar";
  const { id } = useParams<{ id: string }>();

  const nameRef = useRef<HTMLInputElement>(null);
  const isSucsess = useRef(false);

  // Existing permissions
  const [isHeadsetAcsess, setIsHeadsetAccsess] = useState(false);
  const [isCourseAcsess, setIsCourseAccsess] = useState(false);
  const [isStudentAcsess, setIsStudentAccsess] = useState(false);
  const [isSchoolAccess, setIsSchoolAccsess] = useState(false);
  const [isLibraryAcsess, setIsLibraryAccsess] = useState(false);
  const [isReportAcsess, setIsReportAccsess] = useState(false);
  const [isCertificateAcsess, setIsCertificateAccsess] = useState(false);
  const [isDashboardAcsess, setIsDashboardAccsess] = useState(false);
  const [isLogsAcsess, setIsLogsAccsess] = useState(false);
  const [isRoleAcsess, setIsRoleAccsess] = useState(false);
  const [isUserAcsess, setIsUserAccsess] = useState(false);

  // New permissions
  const [canAccessOrganisation, setCanAccessOrganisation] = useState(false);
  const [canCreateOrganisation, setCanCreateOrganisation] = useState(false);
  const [canUpdateOrganisation, setCanUpdateOrganisation] = useState(false);
  const [canCreateSchool, setCanCreateSchool] = useState(false);
  const [canUpdateSchool, setCanUpdateSchool] = useState(false);
  const [canCreateStudent, setCanCreateStudent] = useState(false);
  const [canUpdateStudent, setCanUpdateStudent] = useState(false);

  const [updateRoleMutation, { data: updatedRole, loading, error }] =
    useMutation(updateRole, {
      refetchQueries: [
        { query: GetRolesWithPermessions },
        { query: getRole, variables: { roleId: id } },
      ],
    });

  const {
    data: roleData,
    loading: roleLoading,
    error: roleError,
  } = useQuery(getRole, {
    variables: {
      roleId: id,
    },
  });

  useEffect(() => {
    if (roleData) {
      const role = roleData.role;
      if (nameRef.current) {
        nameRef.current.value = role.name;
      }
      // Existing permissions
      setIsHeadsetAccsess(role.isDevicesAccess);
      setIsCourseAccsess(role.isCoursesAccsess);
      setIsStudentAccsess(role.isStudentsAccess);
      setIsSchoolAccsess(role.isSchoolAccess);
      setIsLibraryAccsess(role.isLibraryAccess);
      setIsReportAccsess(role.isReportsAccess);
      setIsCertificateAccsess(role.isCertificatesAccess);
      setIsDashboardAccsess(role.isDashboardAccess);
      setIsLogsAccsess(role.isLogsAccess);
      setIsRoleAccsess(role.isRolesAccess);
      setIsUserAccsess(role.isUsersAccess);
      // New permissions
      setCanAccessOrganisation(role.canAccessOrganisation || false);
      setCanCreateOrganisation(role.canCreateOrganisation || false);
      setCanUpdateOrganisation(role.canUpdateOrganisation || false);
      setCanCreateSchool(role.canCreateSchool || false);
      setCanUpdateSchool(role.canUpdateSchool || false);
      setCanCreateStudent(role.canCreateStudent || false);
      setCanUpdateStudent(role.canUpdateStudent || false);
    }
  }, [roleData]);

  const handleSave = () => {
    isSucsess.current = false;
    updateRoleMutation({
      variables: {
        updateRoleId: id,
        data: {
          name: nameRef.current?.value,
          isDevicesAccess: isHeadsetAcsess,
          isCoursesAccsess: isCourseAcsess,
          isStudentsAccess: isStudentAcsess,
          isSchoolAccess: isSchoolAccess,
          isLibraryAccess: isLibraryAcsess,
          isReportsAccess: isReportAcsess,
          isCertificatesAccess: isCertificateAcsess,
          isDashboardAccess: isDashboardAcsess,
          isLogsAccess: isLogsAcsess,
          isRolesAccess: isRoleAcsess,
          isUsersAccess: isUserAcsess,
          // New permissions
          canAccessOrganisation,
          canCreateOrganisation,
          canUpdateOrganisation,
          canCreateSchool,
          canUpdateSchool,
          canCreateStudent,
          canUpdateStudent,
        },
      },
    });
  };

  if (error || roleError) {
    toast.error(error?.message || roleError?.message);
  }

  if (updatedRole) {
    if (!isSucsess.current) {
      isSucsess.current = true;
      toast.success(getTranslation("roleUpdatedSuccessfully"));
    }
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Settings"
        title={getTranslation("roles")}
        neasted={true}
        info="updateRolePageDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {loading || roleLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loading />
          </div>
        ) : (
          <>
            <RolesSection
              disabled={false}
              nameRef={nameRef}
              permssions={{
                isHeadsetAcsess,
                isCourseAcsess,
                isStudentAcsess,
                isSchoolAccess,
                isLibraryAcsess,
                isReportAcsess,
                isCertificateAcsess,
                isDashboardAcsess,
                isLogsAcsess,
                isRoleAcsess,
                isUserAcsess,
                setIsHeadsetAccsess,
                setIsCourseAccsess,
                setIsStudentAccsess,
                setIsSchoolAccsess,
                setIsLibraryAccsess,
                setIsReportAccsess,
                setIsCertificateAccsess,
                setIsDashboardAccsess,
                setIsLogsAccsess,
                setIsRoleAccsess,
                setIsUserAccsess,
                // New permissions
                canAccessOrganisation,
                setCanAccessOrganisation,
                canCreateOrganisation,
                setCanCreateOrganisation,
                canUpdateOrganisation,
                setCanUpdateOrganisation,
                canCreateSchool,
                setCanCreateSchool,
                canUpdateSchool,
                setCanUpdateSchool,
                canCreateStudent,
                setCanCreateStudent,
                canUpdateStudent,
                setCanUpdateStudent,
              }}
            />

            {/* Save Button */}
            <div className="mt-8 flex justify-center">
              <Button
                className="
                  h-12 px-8 gap-3
                  bg-gradient-to-r from-primary to-emerald-400
                  hover:from-primary hover:to-primary
                  text-white font-semibold
                  rounded-xl
                  shadow-lg shadow-primary/25
                  hover:shadow-xl hover:shadow-primary/30
                  transition-all duration-300
                  hover:scale-[1.02] active:scale-[0.98]
                "
                onPress={handleSave}
                isLoading={loading}
              >
                {getTranslation("save")}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UpdateRolePage;
