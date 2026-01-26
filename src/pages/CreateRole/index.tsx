import { useState, useRef } from "react";
import ControlCard from "../../Components/ControlCard";
import { Button } from "@nextui-org/react";
import RolesSection from "../../Components/RoleSection";
import { createRole, GetRolesWithPermessions } from "../../graphql/role";
import { useMutation } from "@apollo/client";
import Loading from "../../Components/Loading";
import { toast } from "sonner";
import useTranslationStore from "@/stores/LanguageStore";
import { useNavigate } from "react-router-dom";

const CreateRolePage = () => {
  const { language, getTranslation } = useTranslationStore();
  const isArabic = language === "ar";
  const nameRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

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

  const [createRoleMutation, { loading, error }] = useMutation(createRole, {
    refetchQueries: [{ query: GetRolesWithPermessions }],
    onCompleted: () => {
      toast.success(getTranslation("roleAddedSuccessfully"));
      navigate("/settings/roles");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handleSave = () => {
    if (!nameRef.current?.value?.trim()) {
      toast.error(getTranslation("fillAllFields"));
      return;
    }

    createRoleMutation({
      variables: {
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

  return (
    <div className="flex flex-col min-h-full">
      {/* Full-width navbar */}
      <ControlCard
        icon="Settings"
        title={getTranslation("roles")}
        neasted={true}
        info="createRolePageDescription"
      />

      {/* Content area */}
      <div
        className="flex-1 px-6 py-5"
        style={{ direction: isArabic ? "rtl" : "ltr" }}
      >
        {loading ? (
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

export default CreateRolePage;
