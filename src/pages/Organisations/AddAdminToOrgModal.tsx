import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_ADMIN_TO_ORGANISATION, ADD_USER_TO_ORGANISATION, GET_ALL_USERS } from "@/graphql/organisations";
import useTranslationStore from "@/stores/LanguageStore";
import { toast } from "sonner";
import StyledModal, { StyledSelect, AdminIcon } from "@/Components/shared/StyledModal";

type Organisation = {
  id: string;
  name: string;
  users: { id: string; name: string; email: string }[];
};

type AddAdminToOrgModalProps = {
  isOpen: boolean;
  onClose: () => void;
  organisation: Organisation;
  onSuccess: () => void;
};

const AddAdminToOrgModal = ({
  isOpen,
  onClose,
  organisation,
  onSuccess,
}: AddAdminToOrgModalProps) => {
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const { data: usersData, loading: usersLoading } = useQuery(GET_ALL_USERS, {
    skip: !isOpen,
  });

  const [addUser, { loading }] = useMutation(ADD_USER_TO_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation("admin_added_to_organisation"));
      setSelectedUserId("");
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // Reset selection when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedUserId("");
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (!selectedUserId) {
      toast.error(getTranslation("select_user"));
      return;
    }

    addUser({
      variables: {
        organisationId: organisation.id,
        userId: selectedUserId,
      },
    });
  };

  const handleClose = () => {
    setSelectedUserId("");
    onClose();
  };

  // Filter out admins already in the organisation
  const existingUserIds = organisation.users?.map((u) => u.id) || [];
  const availableUsers =
    usersData?.users?.filter(
      (user: { id: string }) => !existingUserIds.includes(user.id)
    ) || [];

  const userOptions = availableUsers.map((user: { id: string; name: string; email: string }) => ({
    value: user.id,
    label: user.name,
    subLabel: user.email,
  }));

  const footer = (
    <>
      <button
        onClick={handleClose}
        className="
          flex-1 h-12 rounded-xl
          bg-gray-100 dark:bg-gray-800
          text-gray-600 dark:text-gray-300
          font-semibold text-sm
          hover:bg-gray-200 dark:hover:bg-gray-700
          transition-all duration-200
        "
      >
        {getTranslation("cancel") || "Cancel"}
      </button>

      <button
        onClick={handleSubmit}
        disabled={loading || availableUsers.length === 0}
        className="
          flex-1 h-12 rounded-xl
          bg-gradient-to-r from-primary to-emerald-400
          text-white font-semibold text-sm
          shadow-lg shadow-primary/30
          hover:shadow-xl hover:shadow-primary/40
          hover:scale-[1.02] active:scale-[0.98]
          transition-all duration-200
          disabled:opacity-60 disabled:cursor-not-allowed
          flex items-center justify-center gap-2
        "
      >
        {loading ? (
          <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            {getTranslation("add_admin") || "Add Admin"}
          </>
        )}
      </button>
    </>
  );

  return (
    <StyledModal
      isOpen={isOpen}
      onClose={handleClose}
      title={getTranslation("add_admin_to_organisation") || "Add Admin to Organisation"}
      subtitle={organisation.name}
      icon={<AdminIcon />}
      footer={footer}
      size="sm"
    >
      <div className="space-y-4">
        <StyledSelect
          label={getTranslation("select_admin") || "Select Admin"}
          placeholder={getTranslation("choose_admin") || "Choose an admin"}
          options={userOptions}
          value={selectedUserId}
          onChange={setSelectedUserId}
          isRTL={isRTL}
          loading={usersLoading}
          emptyMessage={getTranslation("no_available_admins") || "No available admins to add"}
        />
      </div>
    </StyledModal>
  );
};

export default AddAdminToOrgModal;
