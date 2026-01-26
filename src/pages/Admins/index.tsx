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
            rounded-2xl
            border border-gray-200/50 dark:border-gray-700/30
            p-4
            flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between
          "
        >
          {/* Add button */}
          <Button
            className="
              h-12 px-5 gap-3
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              text-white font-semibold
              rounded-xl
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              transition-all duration-300
              hover:scale-[1.02] active:scale-[0.98]
            "
            onPress={() => setIsCreateModalOpen(true)}
          >
            <Image src={AddIcon} width={20} height={20} />
            <span>{getTranslation("addAdmin")}</span>
            <Image src={UserIcon} width={20} height={20} />
          </Button>

          {/* Search box */}
          <SearchInput
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={getTranslation("search")}
          />
        </div>

        {/* Header with count */}
        <div className="mt-6 flex items-center gap-3">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {getTranslation("admins")}
          </h2>
          <span
            className="
              text-xs font-semibold
              text-primary
              bg-primary/10
              px-3 py-1 rounded-full
            "
          >
            {totalCount}
          </span>
        </div>

        {/* Table */}
        <div className="mt-6">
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