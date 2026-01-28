import { useState, useCallback } from "react";
import ControlCard from "../../Components/ControlCard";
import useTranslationStore from "@/stores/LanguageStore";
import AdminsPage from "../Admins";
import RolesPage from "../Roles";

type TabType = "users" | "roles";

const GeneralSettingsPage = () => {
  const { language, getTranslation } = useTranslationStore();
  const [activeTab, setActiveTab] = useState<TabType>("users");

  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const isUsersAccess = localStorage.getItem("isUsersAccess") === "true";
  const isRolesAccess = localStorage.getItem("isRolesAccess") === "true";

  const isRTL = language === "ar";

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  // Build tabs based on permissions
  const tabs: { key: TabType; label: string }[] = [];
  if (isAdmin || isUsersAccess) {
    tabs.push({ key: "users", label: getTranslation("admins") });
  }
  if (isAdmin || isRolesAccess) {
    tabs.push({ key: "roles", label: getTranslation("roles") });
  }

  // If user only has access to one tab, default to that
  if (tabs.length === 1 && activeTab !== tabs[0].key) {
    setActiveTab(tabs[0].key);
  }

  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Settings"
        title={getTranslation("generalSettings")}
        neasted={false}
        info="settingsPageDescription"
      />

      <div
        className="flex-1 px-4 md:px-6 py-4 md:py-5"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-4 md:mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`
                px-4 md:px-5 py-2 md:py-2.5 rounded-lg md:rounded-xl
                font-medium text-sm
                whitespace-nowrap
                transition-all duration-200
                ${activeTab === tab.key
                  ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                  : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "users" && (isAdmin || isUsersAccess) && (
          <AdminsPage embedded />
        )}
        {activeTab === "roles" && (isAdmin || isRolesAccess) && (
          <RolesPage embedded />
        )}
      </div>
    </div>
  );
};

export default GeneralSettingsPage;
