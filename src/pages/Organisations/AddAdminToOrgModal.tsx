import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_ADMIN_TO_ORGANISATION, GET_ALL_ADMINS } from "@/graphql/organisations";
import useTranslationStore from "@/stores/LanguageStore";
import { toast } from "sonner";
import StyledModal, { StyledSelect, AdminIcon } from "@/Components/shared/StyledModal";

type Organisation = {
  id: string;
  name: string;
  admins: { id: string; name: string; email: string }[];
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
  const [selectedAdminId, setSelectedAdminId] = useState<string>("");
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const { data: adminsData, loading: adminsLoading } = useQuery(GET_ALL_ADMINS, {
    skip: !isOpen,
  });

  const [addAdmin, { loading }] = useMutation(ADD_ADMIN_TO_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation("admin_added_to_organisation"));
      setSelectedAdminId("");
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
      setSelectedAdminId("");
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (!selectedAdminId) {
      toast.error(getTranslation("select_admin"));
      return;
    }

    addAdmin({
      variables: {
        organisationId: organisation.id,
        adminId: selectedAdminId,
      },
    });
  };

  const handleClose = () => {
    setSelectedAdminId("");
    onClose();
  };

  // Filter out admins already in the organisation
  const existingAdminIds = organisation.admins?.map((a) => a.id) || [];
  const availableAdmins =
    adminsData?.admins?.filter(
      (admin: { id: string }) => !existingAdminIds.includes(admin.id)
    ) || [];

  const adminOptions = availableAdmins.map((admin: { id: string; name: string; email: string }) => ({
    value: admin.id,
    label: admin.name,
    subLabel: admin.email,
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
        disabled={loading || availableAdmins.length === 0}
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
          options={adminOptions}
          value={selectedAdminId}
          onChange={setSelectedAdminId}
          isRTL={isRTL}
          loading={adminsLoading}
          emptyMessage={getTranslation("no_available_admins") || "No available admins to add"}
        />
      </div>
    </StyledModal>
  );
};

export default AddAdminToOrgModal;
