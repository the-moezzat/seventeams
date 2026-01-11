import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@nextui-org/react';
import useTranslationStore from '@/stores/LanguageStore';

type DeleteConfirmationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
  itemName: string;
  itemType: 'organisation' | 'school' | 'admin';
};

const DeleteConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  isLoading,
  itemName,
  itemType,
}: DeleteConfirmationModalProps) => {
  const { language, getTranslation } = useTranslationStore();

  const getMessage = () => {
    switch (itemType) {
      case 'organisation':
        return getTranslation('confirm_delete_organisation').replace('{name}', itemName);
      case 'school':
        return getTranslation('confirm_remove_school').replace('{name}', itemName);
      case 'admin':
        return getTranslation('confirm_remove_admin').replace('{name}', itemName);
      default:
        return getTranslation('confirm_delete').replace('{name}', itemName);
    }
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
            {getMessage()}
          </p>
          <p className="text-[#929496] text-xs mt-2">
            {getTranslation('action_cannot_be_undone')}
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
            onPress={onConfirm}
            isLoading={isLoading}
          >
            {getTranslation('confirm')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeleteConfirmationModal;

