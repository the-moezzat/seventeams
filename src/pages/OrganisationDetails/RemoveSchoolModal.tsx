import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@nextui-org/react';
import { useMutation, gql } from '@apollo/client';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';

const REMOVE_SCHOOL_FROM_ORGANISATION = gql`
  mutation RemoveSchoolFromOrganisation($organisationId: String!, $schoolId: String!) {
    removeSchoolFromOrganisation(organisationId: $organisationId, schoolId: $schoolId) {
      id
      name
    }
  }
`;

type School = {
  schoolId: string;
  name: string;
};

type RemoveSchoolModalProps = {
  isOpen: boolean;
  onClose: () => void;
  organisationId: string;
  school: School;
  onSuccess: () => void;
};

const RemoveSchoolModal = ({ 
  isOpen, 
  onClose, 
  organisationId,
  school,
  onSuccess 
}: RemoveSchoolModalProps) => {
  const { language, getTranslation } = useTranslationStore();

  const [removeSchool, { loading }] = useMutation(REMOVE_SCHOOL_FROM_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('school_removed_from_organisation'));
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleConfirm = () => {
    removeSchool({
      variables: { 
        organisationId, 
        schoolId: school.schoolId 
      },
    });
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="sm"
      classNames={{
        body: 'py-6',
        base: 'dark:bg-[#252A33]',
        header: 'border-b border-[#292d32]/20',
        footer: 'border-t border-[#292d32]/20',
      }}
    >
      <ModalContent>
        <ModalHeader 
          className="flex flex-col gap-1 text-text-black dark:text-white"
          style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
        >
          {getTranslation('confirm_action')}
        </ModalHeader>
        <ModalBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          <p className="text-text-black dark:text-white text-sm">
            {getTranslation('confirm_remove_school').replace('{name}', school.name)}
          </p>
        </ModalBody>
        <ModalFooter>
          <Button 
            variant="flat" 
            onPress={onClose}
            className="dark:text-white"
          >
            {getTranslation('cancel')}
          </Button>
          <Button 
            color="danger" 
            onPress={handleConfirm}
            isLoading={loading}
          >
            {getTranslation('remove')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default RemoveSchoolModal;

