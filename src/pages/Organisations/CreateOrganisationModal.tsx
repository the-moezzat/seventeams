import { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_ORGANISATION, GET_ORGANISATIONS, GET_ORGANISATIONS_PAGINATED } from "@/graphql/organisations";
import useTranslationStore from "@/stores/LanguageStore";
import { toast } from "sonner";
import StyledModal, { StyledInput, OrgIcon } from "@/Components/shared/StyledModal";

type CreateOrganisationModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CreateOrganisationModal = ({
  isOpen,
  onClose,
}: CreateOrganisationModalProps) => {
  const [name, setName] = useState("");
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const [createOrganisation, { loading }] = useMutation(CREATE_ORGANISATION, {
    refetchQueries: [
      { query: GET_ORGANISATIONS },
      "OrganisationsPaginated", // Refetch paginated query by operation name
    ],
    onCompleted: () => {
      toast.success(getTranslation("organisation_created_success"));
      setName("");
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error(getTranslation("enter_organisation_name"));
      return;
    }

    createOrganisation({
      variables: { name: name.trim() },
    });
  };

  const handleClose = () => {
    setName("");
    onClose();
  };

  return (
    <StyledModal
      isOpen={isOpen}
      onClose={handleClose}
      title={getTranslation("create_organisation")}
      subtitle={getTranslation("enter_organisation_details")}
      icon={<OrgIcon />}
      size="sm"
      footer={
        <>
          {/* Cancel Button */}
          <button
            onClick={handleClose}
            disabled={loading}
            className={`
              flex-1 h-12 rounded-xl
              font-semibold text-sm
              bg-gray-100 dark:bg-gray-800
              text-gray-700 dark:text-gray-300
              hover:bg-gray-200 dark:hover:bg-gray-700
              transition-all duration-200
              disabled:opacity-50
            `}
          >
            {getTranslation("cancel")}
          </button>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={loading || !name.trim()}
            className={`
              flex-1 h-12 rounded-xl
              font-semibold text-sm text-white
              bg-gradient-to-r from-primary to-emerald-400
              hover:from-primary hover:to-primary
              shadow-lg shadow-primary/25
              hover:shadow-xl hover:shadow-primary/30
              transition-all duration-300
              hover:scale-[1.02] active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed
              disabled:hover:scale-100
              flex items-center justify-center gap-2
            `}
          >
            {loading && (
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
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
            )}
            {getTranslation("create")}
          </button>
        </>
      }
    >
      <div className="space-y-4 pt-2">
        <StyledInput
          label={getTranslation("organisation_name")}
          placeholder={getTranslation("enter_organisation_name")}
          value={name}
          onChange={setName}
          isRTL={isRTL}
          disabled={loading}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
        />
      </div>
    </StyledModal>
  );
};

export default CreateOrganisationModal;
