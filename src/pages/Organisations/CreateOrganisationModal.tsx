import { useState } from 'react';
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
import { CREATE_ORGANISATION, GET_ORGANISATIONS } from '@/graphql/organisations';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';

type CreateOrganisationModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CreateOrganisationModal = ({ isOpen, onClose }: CreateOrganisationModalProps) => {
  const [name, setName] = useState('');
  const { language, getTranslation } = useTranslationStore();

  const [createOrganisation, { loading }] = useMutation(CREATE_ORGANISATION, {
    refetchQueries: [{ query: GET_ORGANISATIONS }],
    onCompleted: () => {
      toast.success(getTranslation('organisation_created_success'));
      setName('');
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

    createOrganisation({
      variables: { name: name.trim() },
    });
  };

  const handleClose = () => {
    setName('');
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
          {getTranslation('create_organisation')}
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
            {getTranslation('create')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateOrganisationModal;

