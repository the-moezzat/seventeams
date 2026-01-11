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

const REMOVE_ADMIN_FROM_ORGANISATION = gql`
  mutation RemoveAdminFromOrganisation($organisationId: String!, $adminId: String!) {
    removeAdminFromOrganisation(organisationId: $organisationId, adminId: $adminId) {
      id
      name
    }
  }
`;

type Admin = {
  id: string;
  name: string;
  email: string;
};

type RemoveAdminModalProps = {
  isOpen: boolean;
  onClose: () => void;
  organisationId: string;
  admin: Admin;
  onSuccess: () => void;
};

const RemoveAdminModal = ({ 
  isOpen, 
  onClose, 
  organisationId,
  admin,
  onSuccess 
}: RemoveAdminModalProps) => {
  const { language, getTranslation } = useTranslationStore();

  const [removeAdmin, { loading }] = useMutation(REMOVE_ADMIN_FROM_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('admin_removed_from_organisation'));
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleConfirm = () => {
    removeAdmin({
      variables: { 
        organisationId, 
        adminId: admin.id 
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
            {getTranslation('confirm_remove_admin').replace('{name}', admin.name)}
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

export default RemoveAdminModal;

