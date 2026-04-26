import { Image } from "@nextui-org/react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useThemeStore } from "../../stores/ThemeStore";
import { useSidebarStore } from "../../stores/SidebarStore";
import useTranslationStore from "../../stores/LanguageStore";
import { canViewOrganisations } from "@/utils/permissions";
import { MdOutlineGroup } from "react-icons/md";
import {
  LogoImage,
  DarkLogo,
  SelectedHeadset,
  Headset,
  SelectedCourses,
  Courses,
  SelectedStudents,
  Students,
  SelectedLibrary,
  Library,
  SelectedReports,
  Reports,
  SelectedCertificates,
  Certificates,
  SelectedDashboard,
  Dashboard,
  SelectedLogs,
  Logs,
  SelectedSettings,
  Settings,
  SelectedSchoolIcon,
  SchoolIcon,
} from "../../assets/SideBar/Open";
import Logo from "../../assets/tuwaiq-symbol.svg";

// Organisation icon - using settings icon as fallback
const OrganisationIcon = Settings;
const SelectedOrganisationIcon = SelectedSettings;

// Collapse toggle icon component
const CollapseIcon = ({ isCollapsed }: { isCollapsed: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-transform duration-300 ${
      isCollapsed ? "rotate-180" : ""
    }`}
  >
    <path
      d="M15 19L8 12L15 5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Mini logo for collapsed state
const MiniLogo = () => (
  <div className="w-10 h-10 rounded-sm  flex items-center justify-center ">
    {/* <span className="text-white font-bold text-lg">7</span> */}
    <img
      src={Logo}
      width={25}
      height={25}
      className="rounded-sm transition-all duration-300"
    />
  </div>
);

// Tooltip component using Portal for proper overflow handling
const Tooltip = ({
  children,
  text,
  show,
}: {
  children: React.ReactNode;
  text: string;
  show: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const { language } = useTranslationStore();

  useEffect(() => {
    if (isHovered && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + rect.height / 2,
        left: language === "ar" ? rect.left - 12 : rect.right + 12,
      });
    }
  }, [isHovered, language]);

  return (
    <div
      ref={triggerRef}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {show &&
        isHovered &&
        createPortal(
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              top: position.top,
              left: position.left,
              transform: `translateY(-50%)${
                language === "ar" ? " translateX(-100%)" : ""
              }`,
            }}
          >
            <div className="relative">
              {/* Arrow */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45
                  ${language === "ar" ? "-right-1" : "-left-1"}`}
              />
              {/* Tooltip body */}
              <div className="relative px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-sm font-medium rounded-lg whitespace-nowrap shadow-xl animate-tooltip-in">
                {text}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};

const SideBar = () => {
  const { dark } = useThemeStore();
  const [active, setActive] = useState("/headsets");
  const {
    isCollapsed,
    toggleCollapsed,
    isMobile,
    isMobileOpen,
    setMobileOpen,
  } = useSidebarStore();
  const navigate = useNavigate();
  const location = useLocation();
  const { language, getTranslation } = useTranslationStore();

  const handleNavigation = (route: string) => {
    setActive(getFirstWordFromPath(route));
    navigate(route);
    // Close mobile sidebar after navigation
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const getFirstWordFromPath = (path: string) => `/${path.split("/")[1]}`;

  useEffect(() => {
    setActive(getFirstWordFromPath(location.pathname));
  }, [location.pathname]);

  const hasAccess = (key: string) => {
    return (
      localStorage.getItem("isAdmin") === "true" ||
      localStorage.getItem(key) === "true"
    );
  };

  const isActive = (route: string) => active === `/${route}`;

  const renderNavItem = (
    key: string,
    icon: { selected: string; default: string | React.ReactNode },
    text: string,
    route: string,
  ) => {
    if (!hasAccess(key)) return null;

    const active = isActive(route);
    const translatedText = getTranslation(text);

    return (
      <Tooltip text={translatedText} show={isCollapsed && !isMobile}>
        <button
          onClick={() => handleNavigation(`/${route}`)}
          className={`
            group relative w-full flex items-center py-3 rounded-xl
            transition-all duration-300 ease-out
            ${language === "ar" ? "flex-row" : "flex-row"}
            ${
              active
                ? "bg-gradient-to-r from-primary/20 to-primary/5 dark:text-gray-400 text-gray-600 shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
            }
            ${isCollapsed && !isMobile ? "justify-center px-0" : "px-4 gap-x-4"}
          `}
        >
          {/* Icon container */}
          <div
            className={`
              relative flex items-center justify-center w-7 h-7 flex-shrink-0
              transition-transform duration-300
              ${active ? "scale-110" : "group-hover:scale-105"}
            `}
          >
            {typeof icon.default === "string" ? (
              <img
                src={dark ? icon.selected : icon.default}
                width={25}
                height={25}
                className="transition-all duration-300"
                alt=""
              />
            ) : (
              icon.default
            )}
            {active && (
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
            )}
          </div>

          {/* Text - completely hidden when collapsed on desktop, always show on mobile */}
          {(isMobile || !isCollapsed) && (
            <span className="font-medium text-sm whitespace-nowrap">
              {translatedText}
            </span>
          )}
        </button>
      </Tooltip>
    );
  };

  const renderOrganisationsItem = () => {
    if (!canViewOrganisations()) return null;

    const active = isActive("organisations");
    const translatedText = getTranslation("sidebar-organisations");

    return (
      <Tooltip text={translatedText} show={isCollapsed && !isMobile}>
        <button
          onClick={() => handleNavigation("/organisations")}
          className={`
            group relative w-full flex items-center py-3 rounded-xl
            transition-all duration-300 ease-out
            ${language === "ar" ? "flex-row" : "flex-row"}
            ${
              active
                ? "bg-gradient-to-r from-primary/20 to-primary/5 dark:text-gray-400 text-gray-600 shadow-sm"
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white"
            }
            ${isCollapsed && !isMobile ? "justify-center px-0" : "px-4 gap-x-4"}
          `}
        >
          {/* Icon container */}
          <div
            className={`
              relative flex items-center justify-center w-7 h-7 flex-shrink-0
              transition-transform duration-300
              ${active ? "scale-110" : "group-hover:scale-105"}
            `}
          >
            <img
              src={dark ? SelectedOrganisationIcon : OrganisationIcon}
              width={25}
              height={25}
              className="transition-all duration-300"
              alt=""
            />
            {active && (
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
            )}
          </div>

          {/* Text - completely hidden when collapsed on desktop, always show on mobile */}
          {(isMobile || !isCollapsed) && (
            <span className="font-medium text-sm whitespace-nowrap">
              {translatedText}
            </span>
          )}
        </button>
      </Tooltip>
    );
  };

  const hasAnyAccess =
    localStorage.getItem("isAdmin") === "true" ||
    localStorage.getItem("isDevicesAccess") === "true" ||
    localStorage.getItem("isCoursesAccess") === "true" ||
    localStorage.getItem("isStudentsAccess") === "true" ||
    localStorage.getItem("isSchoolAccess") === "true" ||
    localStorage.getItem("isLibraryAccess") === "true" ||
    localStorage.getItem("isReportsAccess") === "true" ||
    localStorage.getItem("isCertificatesAccess") === "true" ||
    localStorage.getItem("isDashboardAccess") === "true" ||
    localStorage.getItem("isLogsAccess") === "true" ||
    localStorage.getItem("isRolesAccess") === "true" ||
    canViewOrganisations();

  // useEffect(() => {
  //   console.log(hasAnyAccess);
  // }, [hasAnyAccess]);

  // Determine if sidebar should be visible
  const isVisible = isMobile ? isMobileOpen : true;
  const sidebarWidth = isMobile
    ? "w-[280px]"
    : isCollapsed
      ? "w-[80px]"
      : "w-[240px]";

  return (
    <div
      className={`
        fixed h-screen z-50
        transition-all duration-300 ease-out
        ${sidebarWidth}
        ${isMobile ? (isMobileOpen ? "translate-x-0" : language === "ar" ? "translate-x-full" : "-translate-x-full") : ""}
        ${language === "ar" ? "right-0" : "left-0"}
      `}
    >
      <div
        className={`
          h-full flex flex-col
          bg-white/80 dark:bg-[#1a1f28]/95 backdrop-blur-xl
          border-r border-gray-200/50 dark:border-gray-700/30
          transition-all duration-300
        `}
        style={{
          boxShadow: "0 0 40px rgba(0, 0, 0, 0.08)",
        }}
      >
        {/* Header with logo and collapse button */}
        <div className="relative flex items-center content-center justify-center px-4 py-6 border-b border-gray-100 dark:border-gray-800/50">
          <div
            className={`
              flex items-center content-center overflow-hidden
              transition-all duration-300
              ${isCollapsed ? "justify-center w-full" : ""}
            `}
          >
            {isCollapsed ? (
              <MiniLogo />
            ) : (
              <Image
                src={dark ? DarkLogo : LogoImage}
                width={140}
                height={45}
                className="rounded-sm transition-all duration-300"
              />
            )}
          </div>

          {/* Collapse button - hide on mobile, show close button instead */}
          {isMobile ? (
            <button
              onClick={() => setMobileOpen(false)}
              className={`
                absolute ${language === "ar" ? "left-3" : "right-3"} top-1/2 -translate-y-1/2
                w-8 h-8 rounded-full
                bg-gray-100 dark:bg-gray-800
                hover:bg-red-100 dark:hover:bg-red-900/30
                flex items-center justify-center
                text-gray-500 dark:text-gray-400
                hover:text-red-500
                transition-all duration-300
              `}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <button
              onClick={toggleCollapsed}
              className={`
                absolute ${
                  language === "ar" ? "-left-3" : "-right-3"
                } top-1/2 -translate-y-1/2
                w-6 h-6 rounded-full
                bg-white dark:bg-gray-800
                border border-gray-200 dark:border-gray-700
                shadow-md hover:shadow-lg
                flex items-center justify-center
                text-gray-500 dark:text-gray-400
                hover:text-primary hover:border-primary/50
                transition-all duration-300
                z-50
                ${language === "ar" ? "rotate-180" : ""}
              `}
            >
              <CollapseIcon isCollapsed={isCollapsed} />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        {hasAnyAccess ? (
          <nav
            className={`
              flex-1 overflow-y-auto overflow-x-hidden
              px-3 py-4 space-y-1
              sidebar-scroll
            `}
            style={{ direction: language === "ar" ? "rtl" : "ltr" }}
          >
            {renderNavItem(
              "isDevicesAccess",
              { selected: SelectedHeadset, default: Headset },
              "sidebar-headset",
              "headsets",
            )}
            {/* {renderNavItem(
              "isCoursesAccess",
              { selected: SelectedCourses, default: Courses },
              "sidebar-course",
              "courses"
            )} */}
            {renderOrganisationsItem()}
            {renderNavItem(
              "isSchoolAccess",
              { selected: SelectedSchoolIcon, default: SchoolIcon },
              "sidebar-schools",
              "schools",
            )}

            {renderNavItem(
              "isStudentsAccess",
              { selected: SelectedStudents, default: Students },
              "sidebar-students",
              "students",
            )}

            {/* {renderNavItem(
              "isStagesAccess",
              {
                selected: SelectedSchoolIcon,
                default: <MdOutlineGroup className="text-3xl" />,
              },
              "sidebar-stages",
              "stages"
            )}
            {renderNavItem(
              "isGradesAccess",
              {
                selected: SelectedSchoolIcon,
                default: <MdOutlineGroup className="text-3xl" />,
              },
              "sidebar-grades",
              "grades"
            )}
            {renderNavItem(
              "isSemestersAccess",
              {
                selected: SelectedSchoolIcon,
                default: <MdOutlineGroup className="text-3xl" />,
              },
              "sidebar-semesters",
              "semesters"
            )} */}
            {/* {renderNavItem(
              "isLibraryAccess",
              { selected: SelectedLibrary, default: Library },
              "sidebar-library",
              "library"
            )} */}
            {/* {renderNavItem(
              "isReportsAccess",
              { selected: SelectedReports, default: Reports },
              "sidebar-reports",
              "reports"
            )} */}
            {renderNavItem(
              "isCertificatesAccess",
              { selected: SelectedCertificates, default: Certificates },
              "sidebar-certificates",
              "certificates",
            )}
            {/* {renderNavItem(
              "isDashboardAccess",
              { selected: SelectedDashboard, default: Dashboard },
              "sidebar-dashboard",
              "dashboard"
            )} */}
            {renderNavItem(
              "isLogsAccess",
              { selected: SelectedLogs, default: Logs },
              "sidebar-logs",
              "logs",
            )}
            {renderNavItem(
              "isRolesAccess",
              { selected: SelectedSettings, default: Settings },
              "sidebar-settings",
              "settings",
            )}
          </nav>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400 text-sm text-center px-4">
            {getTranslation("please_login") ||
              "Please login to access the application"}
          </div>
        )}

        {/* Bottom gradient fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white dark:from-[#1a1f28] to-transparent" />
      </div>

      {/* Custom scrollbar styles */}
      <style>{`
        .sidebar-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .sidebar-scroll::-webkit-scrollbar-track {
          background: transparent;
          margin: 8px 0;
        }

        .sidebar-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #4F29B5 0%, #3D1A7A 100%);
          border-radius: 10px;
          border: 2px solid transparent;
          background-clip: padding-box;
        }

        .sidebar-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #A78BFA 0%, #4F29B5 100%);
          background-clip: padding-box;
        }

        /* Firefox */
        .sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: #4F29B5 transparent;
        }

        @keyframes tooltip-in {
          from {
            opacity: 0;
            transform: translateX(-8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        .animate-tooltip-in {
          animation: tooltip-in 0.2s ease-out forwards;
        }

        /* RTL tooltip animation */
        [dir="rtl"] .animate-tooltip-in,
        .rtl .animate-tooltip-in {
          animation-name: tooltip-in-rtl;
        }

        @keyframes tooltip-in-rtl {
          from {
            opacity: 0;
            transform: translateX(8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default SideBar;
