import { useState, useEffect } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
} from '@nextui-org/react';
import { useMutation } from '@apollo/client';
import { UPDATE_ORGANISATION } from '@/graphql/organisations';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';

type Organisation = {
  id: string;
  name: string;
};

type EditOrganisationModalProps = {
  isOpen: boolean;
  onClose: () => void;
  organisation: Organisation;
  onSuccess: () => void;
};

const EditOrganisationModal = ({ 
  isOpen, 
  onClose, 
  organisation, 
  onSuccess 
}: EditOrganisationModalProps) => {
  const [name, setName] = useState(organisation.name);
  const { language, getTranslation } = useTranslationStore();

  useEffect(() => {
    setName(organisation.name);
  }, [organisation]);

  const [updateOrganisation, { loading }] = useMutation(UPDATE_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('organisation_updated_success'));
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error(getTranslation('enter_organisation_name'));
      return;
    }

    updateOrganisation({
      variables: { 
        id: organisation.id, 
        name: name.trim() 
      },
    });
  };

  const handleClose = () => {
    setName(organisation.name);
    onClose();
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose}
      size="md"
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
          {getTranslation('edit_organisation')}
        </ModalHeader>
        <ModalBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          <Input
            label={getTranslation('organisation_name')}
            placeholder={getTranslation('enter_organisation_name')}
            value={name}
            onValueChange={setName}
            variant="bordered"
            classNames={{
              input: 'dark:text-white',
              label: 'dark:text-white',
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSubmit();
              }
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button 
            variant="flat" 
            onPress={handleClose}
            className="dark:text-white"
          >
            {getTranslation('cancel')}
          </Button>
          <Button 
            color="primary" 
            onPress={handleSubmit}
            isLoading={loading}
          >
            {getTranslation('save')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default EditOrganisationModal;

