import HeadsetLight from "../../assets/ControlCard/Light/Headset.svg";
import CoursesLight from "../../assets/ControlCard/Light/Courses.svg";
import StudentLight from "../../assets/ControlCard/Light/Users.svg";
import LibraryLight from "../../assets/ControlCard/Light/Library.svg";
import CertificateLight from "../../assets/ControlCard/Light/Certificates.svg";
import SystemIconLight from "../../assets/ControlCard/Light/System.svg";
import ReportLight from "../../assets/ControlCard/Light/Reports.svg";
import SettingLight from "../../assets/ControlCard/Light/Settings.svg";
import DashboardLight from "../../assets/ControlCard/Light/Dashboard.svg";
import SchoolLight from "../../assets/ControlCard/Light/school.svg";
import BackIconLight from "../../assets/ControlCard/Light/Iconsax/Outline/arrowleft.svg";
import DarkArrow from "../../assets/ControlCard/dark/arrow.svg";

import useTranslationStore from "../../stores/LanguageStore";
import { useSidebarStore } from "../../stores/SidebarStore";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/react";

import { Switch, cn, Button, Avatar } from "@nextui-org/react";
import Placeholder from "../../assets/ControlCard/placeholder.jpeg";
import { useNavigate } from "react-router-dom";
import { useThemeStore } from "../../stores/ThemeStore";
import { useEffect, useState } from "react";

// Burger Menu Icon
const BurgerIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 7H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M3 12H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M3 17H21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// More/Ellipsis Icon for mobile dropdown
const MoreIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="2" fill="currentColor" />
    <circle cx="12" cy="5" r="2" fill="currentColor" />
    <circle cx="12" cy="19" r="2" fill="currentColor" />
  </svg>
);

type Props = {
  icon: string;
  title: string;
  neasted: boolean;
  info?: string;
};

// Moon Icon Component
const MoonIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21.5287 15.9294C21.3687 15.6594 20.9187 15.2394 19.5787 15.4394C18.6787 15.5494 17.7587 15.5694 16.8487 15.4694C14.2887 15.1994 11.9987 13.9994 10.3887 12.0894C9.00867 10.4194 8.24867 8.30938 8.28867 6.13938C8.29867 5.29938 8.42867 4.46938 8.67867 3.66938C8.92867 2.86938 8.59867 2.38938 8.38867 2.18938C8.16867 1.97938 7.66867 1.65938 6.82867 1.94938C3.37867 3.17938 0.949674 6.46938 0.989674 10.2794C1.04967 15.1994 5.08867 19.4294 9.97867 19.8594C12.0387 20.0394 14.0187 19.5694 15.7287 18.5594C17.4187 17.5594 18.7287 16.0494 19.5487 14.2294C19.8487 13.5894 19.9087 13.0594 19.8487 12.6494C19.7787 12.2294 19.5187 11.8994 19.1087 11.6594"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Sun Icon Component
const SunIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Globe/Language Icon
const GlobeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 3H9C7 8.5 7 15.5 9 21H8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 3C17 8.5 17 15.5 15 21"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 16V15C8.5 17 15.5 17 21 15V16"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 9C8.5 7 15.5 7 21 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Logout Icon
const LogoutIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.90002 7.56023C9.21002 3.96023 11.06 2.49023 15.11 2.49023H15.24C19.71 2.49023 21.5 4.28023 21.5 8.75023V15.2702C21.5 19.7402 19.71 21.5302 15.24 21.5302H15.11C11.09 21.5302 9.24002 20.0802 8.91002 16.5402"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 12H3.62"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.85 8.65039L2.5 12.0004L5.85 15.3504"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Info Icon
const InfoIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 8V13"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.9946 16H12.0036"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Back Arrow Icon
const BackArrowIcon = ({ className }: { className?: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M15 19.9201L8.47997 13.4001C7.70997 12.6301 7.70997 11.3701 8.47997 10.6001L15 4.08008"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ControlCard = ({ icon, title, neasted, info }: Props) => {
  const { dark, setTheme } = useThemeStore();
  const { language, setLanguage, getTranslation } = useTranslationStore();
  const { isMobile, toggleMobileOpen } = useSidebarStore();
  const [userName, setUserName] = useState("User");
  const [userEmail, setUserEmail] = useState("User");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setTheme(
      localStorage.getItem("theme")
        ? localStorage.getItem("theme") === "dark"
        : false
    );
    // Get user name from localStorage if available
    const storedName = localStorage.getItem("name");
    const storedEmail = localStorage.getItem("email");
    if (storedName) setUserName(storedName);
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const navigate = useNavigate();

  const handelLogout = () => {
    document.cookie = `Authorization=; path=/; max-age=${0}`;
    localStorage.clear();
    navigate("/login");
  };

  const getIcon = (icon: string) => {
    switch (icon) {
      case "Headset":
        return HeadsetLight;
      case "Courses":
        return CoursesLight;
      case "Students":
        return StudentLight;
      case "Library":
        return LibraryLight;
      case "Reports":
        return ReportLight;
      case "Certificates":
        return CertificateLight;
      case "Dashboard":
        return DashboardLight;
      case "System":
        return SystemIconLight;
      case "Settings":
        return SettingLight;
      case "Schools":
        return SchoolLight;
      case "Organisations":
        return SettingLight;
      default:
        return HeadsetLight;
    }
  };

  const setThemeHandler = (isDark: boolean) => {
    setTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <div
      className="w-full"
      style={{ direction: language === "ar" ? "rtl" : "ltr" }}
    >
      <div
        className={`
          w-full px-4 md:px-6 py-3 md:py-4
          bg-white/70 dark:bg-[#1e2330]/80
          backdrop-blur-xl
          border-b border-gray-200/50 dark:border-gray-700/30
          transition-all duration-300
        `}
      >
        <div className="flex items-center justify-between">
          {/* Left Section - Title & Navigation */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Burger Menu Button - Mobile Only */}
            {isMobile && (
              <button
                onClick={toggleMobileOpen}
                className={`
                  flex items-center justify-center
                  w-10 h-10 rounded-xl
                  bg-gray-100 dark:bg-white/5
                  hover:bg-primary/10 dark:hover:bg-primary/20
                  border border-gray-200/50 dark:border-gray-700/50
                  hover:border-primary/30
                  text-gray-600 dark:text-gray-300
                  hover:text-primary
                  transition-all duration-300
                  active:scale-95
                `}
              >
                <BurgerIcon />
              </button>
            )}

            {/* Back Button */}
            {neasted && (
              <button
                onClick={() => navigate(-1)}
                className={`
                  group flex items-center justify-center
                  w-10 h-10 rounded-xl
                  bg-gray-100 dark:bg-white/5
                  hover:bg-primary/10 dark:hover:bg-primary/20
                  border border-gray-200/50 dark:border-gray-700/50
                  hover:border-primary/30
                  transition-all duration-300
                  hover:scale-105 active:scale-95
                `}
              >
                <BackArrowIcon
                  className={`
                    text-gray-600 dark:text-gray-300
                    group-hover:text-primary
                    transition-colors duration-300
                    ${language === "ar" ? "rotate-180" : ""}
                  `}
                />
              </button>
            )}

            {/* Icon & Title */}
            <div className="flex items-center gap-3">
              <div
                className={`
                  flex items-center justify-center
                  w-10 h-10 md:w-11 md:h-11 rounded-xl
                  bg-gradient-to-br from-primary/20 to-emerald-500/10
                  dark:from-primary/30 dark:to-emerald-500/20
                  border border-primary/20
                `}
              >
                <img src={getIcon(icon)} className="w-5 h-5 md:w-6 md:h-6" alt="" />
              </div>

              {/* Title - Hidden on mobile, shown on desktop */}
              <div className="hidden md:flex flex-col">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white tracking-tight">
                  {getTranslation(title)}
                </h1>

                {/* Info Dropdown */}
                {info && (
                  <Dropdown>
                    <DropdownTrigger>
                      <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-primary transition-colors mt-0.5">
                        <span>{getTranslation("info")}</span>
                        <InfoIcon />
                      </button>
                    </DropdownTrigger>
                    <DropdownMenu
                      aria-label="Info"
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700"
                    >
                      <DropdownItem
                        key="info"
                        className="text-gray-600 dark:text-gray-300 text-sm"
                      >
                        {getTranslation(info)}
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                )}
              </div>
            </div>
          </div>

          {/* Right Section - Controls */}
          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle */}
            <div
              dir="ltr"
              className={`
                flex items-center gap-2 px-3 py-2
                bg-gray-100 dark:bg-white/5
                rounded-xl
                border border-gray-200/50 dark:border-gray-700/50
              `}
            >
              <SunIcon />
              <Switch
                size="sm"
                isSelected={dark}
                onChange={() => setThemeHandler(!dark)}
                classNames={{
                  wrapper: cn(
                    "bg-gray-300 dark:bg-gray-600",
                    "group-data-[selected=true]:bg-gradient-to-r group-data-[selected=true]:from-primary group-data-[selected=true]:to-emerald-400"
                  ),
                  thumb: cn("bg-white shadow-md"),
                }}
              />
              <MoonIcon />
            </div>

            {/* Language Button */}
            <Button
              isIconOnly
              onPress={() =>
                language === "ar" ? setLanguage("en") : setLanguage("ar")
              }
              className={`
                w-10 h-10 min-w-0 rounded-xl
                bg-gray-100 dark:bg-white/5
                hover:bg-primary/10 dark:hover:bg-primary/20
                border border-gray-200/50 dark:border-gray-700/50
                hover:border-primary/30
                text-gray-600 dark:text-gray-300
                hover:text-primary
                transition-all duration-300
                hover:scale-105 active:scale-95
              `}
            >
              <GlobeIcon />
            </Button>

            {/* Logout Button */}
            <Button
              isIconOnly
              onClick={handelLogout}
              className={`
                w-10 h-10 min-w-0 rounded-xl
                bg-gray-100 dark:bg-white/5
                hover:bg-red-500/10 dark:hover:bg-red-500/20
                border border-gray-200/50 dark:border-gray-700/50
                hover:border-red-500/30
                text-gray-600 dark:text-gray-300
                hover:text-red-500
                transition-all duration-300
                hover:scale-105 active:scale-95
              `}
            >
              <LogoutIcon />
            </Button>

            {/* Divider */}
            <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-1" />

            {/* User Profile */}
            <button
              className={`
                flex items-center gap-3 px-3 py-2
                bg-gray-100/50 dark:bg-white/5
                hover:bg-gray-100 dark:hover:bg-white/10
                rounded-xl
                border border-gray-200/50 dark:border-gray-700/50
                transition-all duration-300
                hover:scale-[1.02] active:scale-[0.98]
              `}
            >
              <div className="flex flex-col items-start">
                <span className="text-sm font-semibold text-gray-800 dark:text-white">
                  {userName}
                </span>
                <span className="text-[10px] text-gray-400">{userEmail}</span>
              </div>
            </button>
          </div>

          {/* Mobile Controls - Dropdown Menu */}
          {isMobile && (
            <Dropdown 
              isOpen={isMobileMenuOpen} 
              onOpenChange={setIsMobileMenuOpen}
              placement={language === "ar" ? "bottom-start" : "bottom-end"}
            >
              <DropdownTrigger>
                <button
                  className={`
                    flex items-center justify-center
                    w-10 h-10 rounded-xl
                    bg-gray-100 dark:bg-white/5
                    hover:bg-primary/10 dark:hover:bg-primary/20
                    border border-gray-200/50 dark:border-gray-700/50
                    hover:border-primary/30
                    text-gray-600 dark:text-gray-300
                    hover:text-primary
                    transition-all duration-300
                    active:scale-95
                  `}
                >
                  <MoreIcon />
                </button>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Mobile Menu"
                className="bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 min-w-[200px]"
              >
                {/* User Info */}
                <DropdownItem
                  key="user"
                  className="py-3 cursor-default"
                  isReadOnly
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-800 dark:text-white">
                      {userName}
                    </span>
                    <span className="text-xs text-gray-400">{userEmail}</span>
                  </div>
                </DropdownItem>
                
                {/* Theme Toggle */}
                <DropdownItem
                  key="theme"
                  className="py-3"
                  onPress={() => setThemeHandler(!dark)}
                >
                  <div className="flex items-center gap-3">
                    {dark ? <MoonIcon /> : <SunIcon />}
                    <span className="text-gray-600 dark:text-gray-300">
                      {dark ? (getTranslation("light_mode") || "Light Mode") : (getTranslation("dark_mode") || "Dark Mode")}
                    </span>
                  </div>
                </DropdownItem>

                {/* Language Toggle */}
                <DropdownItem
                  key="language"
                  className="py-3"
                  onPress={() => language === "ar" ? setLanguage("en") : setLanguage("ar")}
                >
                  <div className="flex items-center gap-3">
                    <GlobeIcon />
                    <span className="text-gray-600 dark:text-gray-300">
                      {language === "ar" ? "English" : "العربية"}
                    </span>
                  </div>
                </DropdownItem>

                {/* Logout */}
                <DropdownItem
                  key="logout"
                  className="py-3 text-red-500"
                  onPress={handelLogout}
                >
                  <div className="flex items-center gap-3">
                    <LogoutIcon />
                    <span>{getTranslation("logout") || "Logout"}</span>
                  </div>
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          )}
        </div>
      </div>
    </div>
  );
};

export default ControlCard;
