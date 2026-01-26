import { Switch, cn, Tooltip } from "@nextui-org/react";
import useTranslationStore from "@/stores/LanguageStore";
import { useRef, useState, useEffect } from "react";

// Component to handle truncated text with tooltip
const TruncatedText = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (element) {
      setIsTruncated(element.scrollWidth > element.clientWidth);
    }
  }, [text]);

  if (isTruncated) {
    return (
      <Tooltip
        content={text}
        placement="top"
        classNames={{
          content:
            "bg-gray-900 dark:bg-gray-700 text-white text-xs px-3 py-2 rounded-lg max-w-xs",
        }}
      >
        <p ref={textRef} className={className}>
          {text}
        </p>
      </Tooltip>
    );
  }

  return (
    <p ref={textRef} className={className}>
      {text}
    </p>
  );
};

type RolesSectionProps = {
  disabled: boolean;
  nameRef: React.MutableRefObject<HTMLInputElement>;
  permssions: PermissionsType;
};

type PermissionsType = {
  isHeadsetAcsess: boolean;
  setIsHeadsetAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isCourseAcsess: boolean;
  setIsCourseAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isStudentAcsess: boolean;
  setIsStudentAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isSchoolAccess: boolean;
  setIsSchoolAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isLibraryAcsess: boolean;
  setIsLibraryAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isReportAcsess: boolean;
  setIsReportAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isCertificateAcsess: boolean;
  setIsCertificateAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isDashboardAcsess: boolean;
  setIsDashboardAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isLogsAcsess: boolean;
  setIsLogsAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isRoleAcsess: boolean;
  setIsRoleAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  isUserAcsess: boolean;
  setIsUserAccsess: React.Dispatch<React.SetStateAction<boolean>>;
  // New permissions
  canAccessOrganisation: boolean;
  setCanAccessOrganisation: React.Dispatch<React.SetStateAction<boolean>>;
  canCreateOrganisation: boolean;
  setCanCreateOrganisation: React.Dispatch<React.SetStateAction<boolean>>;
  canUpdateOrganisation: boolean;
  setCanUpdateOrganisation: React.Dispatch<React.SetStateAction<boolean>>;
  canCreateSchool: boolean;
  setCanCreateSchool: React.Dispatch<React.SetStateAction<boolean>>;
  canUpdateSchool: boolean;
  setCanUpdateSchool: React.Dispatch<React.SetStateAction<boolean>>;
  canCreateStudent: boolean;
  setCanCreateStudent: React.Dispatch<React.SetStateAction<boolean>>;
  canUpdateStudent: boolean;
  setCanUpdateStudent: React.Dispatch<React.SetStateAction<boolean>>;
};

type PermissionItem = {
  name: string;
  description: string;
  selected: boolean;
  onChange: React.Dispatch<React.SetStateAction<boolean>>;
};

type PermissionCategory = {
  title: string;
  icon: React.ReactNode;
  items: PermissionItem[];
};

const RolesSection = ({ disabled, nameRef, permssions }: RolesSectionProps) => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // Group permissions by category
  const permissionCategories: PermissionCategory[] = [
    {
      title: getTranslation("organisationPermissions") || "Organisation",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      items: [
        {
          name: getTranslation("canAccessOrganisation") || "Access Organisations",
          description: getTranslation("canAccessOrganisationDesc") || "View organisations",
          selected: permssions.canAccessOrganisation,
          onChange: permssions.setCanAccessOrganisation,
        },
        {
          name: getTranslation("canCreateOrganisation") || "Create Organisation",
          description: getTranslation("canCreateOrganisationDesc") || "Add new organisations",
          selected: permssions.canCreateOrganisation,
          onChange: permssions.setCanCreateOrganisation,
        },
        {
          name: getTranslation("canUpdateOrganisation") || "Update Organisation",
          description: getTranslation("canUpdateOrganisationDesc") || "Edit organisations",
          selected: permssions.canUpdateOrganisation,
          onChange: permssions.setCanUpdateOrganisation,
        },
      ],
    },
    {
      title: getTranslation("schoolPermissions") || "Schools",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      items: [
        {
          name: getTranslation("schoolControl") || "School Access",
          description: getTranslation("schoolControlDescription") || "View schools",
          selected: permssions.isSchoolAccess,
          onChange: permssions.setIsSchoolAccsess,
        },
        {
          name: getTranslation("canCreateSchool") || "Create School",
          description: getTranslation("canCreateSchoolDesc") || "Add new schools",
          selected: permssions.canCreateSchool,
          onChange: permssions.setCanCreateSchool,
        },
        {
          name: getTranslation("canUpdateSchool") || "Update School",
          description: getTranslation("canUpdateSchoolDesc") || "Edit schools",
          selected: permssions.canUpdateSchool,
          onChange: permssions.setCanUpdateSchool,
        },
      ],
    },
    {
      title: getTranslation("studentPermissions") || "Students",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      items: [
        {
          name: getTranslation("studentControl") || "Student Access",
          description: getTranslation("studentControlDescription") || "View students",
          selected: permssions.isStudentAcsess,
          onChange: permssions.setIsStudentAccsess,
        },
        {
          name: getTranslation("canCreateStudent") || "Create Student",
          description: getTranslation("canCreateStudentDesc") || "Add new students",
          selected: permssions.canCreateStudent,
          onChange: permssions.setCanCreateStudent,
        },
        {
          name: getTranslation("canUpdateStudent") || "Update Student",
          description: getTranslation("canUpdateStudentDesc") || "Edit students",
          selected: permssions.canUpdateStudent,
          onChange: permssions.setCanUpdateStudent,
        },
      ],
    },
    {
      title: getTranslation("systemPermissions") || "System",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      items: [
        {
          name: getTranslation("dashboardControl") || "Dashboard",
          description: getTranslation("dashboardControlDescription") || "View dashboard",
          selected: permssions.isDashboardAcsess,
          onChange: permssions.setIsDashboardAccsess,
        },
        {
          name: getTranslation("logsControl") || "Logs",
          description: getTranslation("logsControlDescription") || "View system logs",
          selected: permssions.isLogsAcsess,
          onChange: permssions.setIsLogsAccsess,
        },
        {
          name: getTranslation("roleControl") || "Roles",
          description: getTranslation("roleControlDescription") || "Manage roles",
          selected: permssions.isRoleAcsess,
          onChange: permssions.setIsRoleAccsess,
        },
        {
          name: getTranslation("adminControl") || "Admins",
          description: getTranslation("adminControlDescription") || "Manage admins",
          selected: permssions.isUserAcsess,
          onChange: permssions.setIsUserAccsess,
        },
      ],
    },
    {
      title: getTranslation("contentPermissions") || "Content",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      items: [
        {
          name: getTranslation("deviceControl") || "Devices",
          description: getTranslation("deviceControlDescription") || "Manage VR devices",
          selected: permssions.isHeadsetAcsess,
          onChange: permssions.setIsHeadsetAccsess,
        },
        {
          name: getTranslation("showCoursesSection") || "Courses",
          description: getTranslation("showCoursesSectionDescription") || "View courses",
          selected: permssions.isCourseAcsess,
          onChange: permssions.setIsCourseAccsess,
        },
        {
          name: getTranslation("mediaControl") || "Library",
          description: getTranslation("mediaControlDescription") || "Manage media",
          selected: permssions.isLibraryAcsess,
          onChange: permssions.setIsLibraryAccsess,
        },
        {
          name: getTranslation("reportControl") || "Reports",
          description: getTranslation("reportControlDescription") || "View reports",
          selected: permssions.isReportAcsess,
          onChange: permssions.setIsReportAccsess,
        },
        {
          name: getTranslation("certificateControl") || "Certificates",
          description: getTranslation("certificateControlDescription") || "Manage certificates",
          selected: permssions.isCertificateAcsess,
          onChange: permssions.setIsCertificateAccsess,
        },
      ],
    },
  ];

  return (
    <div
      className={`w-full ${disabled ? "opacity-50 pointer-events-none" : ""}`}
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      {/* Role Name Input */}
      <div
        className="
          w-full
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          rounded-2xl
          border border-gray-200/50 dark:border-gray-700/30
          p-6
          mb-6
        "
      >
        <label
          htmlFor="roleName"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
        >
          {getTranslation("roleName")}
        </label>
        <input
          id="roleName"
          type="text"
          className="
            w-full h-12
            px-4
            bg-gray-100/80 dark:bg-white/5
            border border-gray-200/50 dark:border-gray-700/30
            rounded-xl
            text-gray-800 dark:text-white
            placeholder:text-gray-400
            outline-none
            focus:ring-2 focus:ring-primary/30
            focus:border-primary/50
            transition-all duration-300
          "
          disabled={disabled}
          ref={nameRef}
          placeholder={getTranslation("enterRoleName") || "Enter role name"}
        />
      </div>

      {/* Permissions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {permissionCategories.map((category, categoryIndex) => (
          <div
            key={categoryIndex}
            className="
              bg-white/70 dark:bg-[#1e2330]/80
              backdrop-blur-xl
              rounded-2xl
              border border-gray-200/50 dark:border-gray-700/30
              overflow-hidden
            "
          >
            {/* Category Header */}
            <div
              className="
                flex items-center gap-3
                px-5 py-4
                bg-gradient-to-r from-primary/10 to-emerald-400/10
                border-b border-gray-200/50 dark:border-gray-700/30
              "
            >
              <div className="text-primary">{category.icon}</div>
              <h3 className="font-bold text-gray-800 dark:text-white">
                {category.title}
              </h3>
            </div>

            {/* Permission Items */}
            <div className="p-4 space-y-3">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`
                    flex items-center gap-3
                    p-3
                    bg-gray-50/50 dark:bg-white/5
                    rounded-xl
                    hover:bg-gray-100/50 dark:hover:bg-white/10
                    transition-colors duration-200
                    ${isRTL ? "flex-row-reverse" : "flex-row"}
                  `}
                >
                  <div
                    className={`flex-1 min-w-0 ${isRTL ? "text-right" : "text-left"}`}
                  >
                    <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                      {item.name}
                    </p>
                    <TruncatedText
                      text={item.description}
                      className="text-xs text-gray-500 dark:text-gray-400 truncate"
                    />
                  </div>
                  <div className="flex-shrink-0">
                    <Switch
                      isSelected={item.selected}
                      onValueChange={item.onChange}
                      isDisabled={disabled}
                      size="sm"
                      classNames={{
                        wrapper: cn(
                          "group-data-[selected=true]:bg-gradient-to-r",
                          "group-data-[selected=true]:from-primary",
                          "group-data-[selected=true]:to-emerald-400"
                        ),
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RolesSection;
