import { useState, useCallback } from "react";
import AddIcon from "../../assets/students/add.svg";
import UserIcon from "../../assets/students/user.svg";
import { Image, Button } from "@nextui-org/react";
import AdminsTable from "./Table";
import useTranslationStore from "@/stores/LanguageStore";
import { SearchInput } from "@/Components/shared";
import { useQuery } from "@apollo/client";
import { GetUsers } from "@/graphql/users";
import ControlCard from "@/Components/ControlCard";
import CreateAdminModal from "./CreateAdminModal";

type AdminsPageProps = {
  embedded?: boolean;
};

const AdminsPage = ({ embedded = false }: AdminsPageProps) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { language, getTranslation } = useTranslationStore();

  const { data: usersData, refetch } = useQuery(GetUsers);
  const totalCount = usersData?.admin?.users?.length || 0;

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const isArabic = language === "ar";

  const content = (
    <>
      <div style={{ direction: isArabic ? "rtl" : "ltr" }}>
        {/* Top action bar */}
        <div
          className="
            w-full
            bg-white/70 dark:bg-[#1e2330]/80
            backdrop-blur-xl
            rounded-xl md:rounded-2xl
            border border-gray-200/50 dark:border-gray-700/30
            p-3 md:p-4
            flex flex-col sm:flex-row gap-3 md:gap-4 sm:items-center sm:justify-between
          "
        >
          {/* Add button */}
          <Button
            className="
              h-10 md:h-12 px-4 md:px-5 gap-2 md:gap-3
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white font-semibold
              text-sm md:text-base
              rounded-lg md:rounded-xl
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              transition-all duration-300
              hover:scale-[1.02] active:scale-[0.98]
              w-full sm:w-auto
            "
            onPress={() => setIsCreateModalOpen(true)}
          >
            <Image src={AddIcon} width={18} height={18} className="md:w-5 md:h-5" />
            <span className="truncate">{getTranslation("addAdmin")}</span>
            <Image src={UserIcon} width={18} height={18} className="hidden sm:block md:w-5 md:h-5" />
          </Button>

          {/* Search box */}
          <div className="w-full sm:max-w-xs md:max-w-sm">
            <SearchInput
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder={getTranslation("search")}
            />
          </div>
        </div>

        {/* Header with count */}
        <div className="mt-4 md:mt-6 flex items-center gap-2 md:gap-3">
          <h2 className="text-base md:text-xl font-bold text-gray-800 dark:text-white">
            {getTranslation("admins")}
          </h2>
          <span
            className="
              text-[10px] md:text-xs font-semibold
              text-primary
              bg-primary/10
              px-2 md:px-3 py-0.5 md:py-1 rounded-full
            "
          >
            {totalCount}
          </span>
        </div>

        {/* Table */}
        <div className="mt-4 md:mt-6">
          <AdminsTable searchQuery={searchQuery} />
        </div>
      </div>

      {/* Create Admin Modal */}
      <CreateAdminModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => refetch()}
      />
    </>
  );

  // When embedded in Settings page, don't show ControlCard
  if (embedded) {
    return content;
  }

  // When accessed directly via /settings/admins, show with ControlCard
  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Settings"
        title={getTranslation("admins")}
        neasted={true}
        info="adminsPageDescription"
      />
      <div className="flex-1 px-6 py-5">{content}</div>
    </div>
  );
};

export default AdminsPage;