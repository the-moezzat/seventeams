import { useState } from 'react';
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Select,
  SelectItem,
} from '@nextui-org/react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_ADMIN_TO_ORGANISATION, GET_ALL_ADMINS } from '@/graphql/organisations';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';
import Loading from '@/Components/Loading';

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
  onSuccess 
}: AddAdminToOrgModalProps) => {
  const [selectedAdminId, setSelectedAdminId] = useState<string>('');
  const { language, getTranslation } = useTranslationStore();

  const { data: adminsData, loading: adminsLoading } = useQuery(GET_ALL_ADMINS);

  const [addAdmin, { loading }] = useMutation(ADD_ADMIN_TO_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('admin_added_to_organisation'));
      setSelectedAdminId('');
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!selectedAdminId) {
      toast.error(getTranslation('select_admin'));
      return;
    }

    addAdmin({
      variables: { 
        organisationId: organisation.id, 
        adminId: selectedAdminId 
      },
    });
  };

  const handleClose = () => {
    setSelectedAdminId('');
    onClose();
  };

  // Filter out admins already in the organisation
  const existingAdminIds = organisation.admins?.map(a => a.id) || [];
  const availableAdmins = adminsData?.admins?.filter(
    (admin: { id: string }) => !existingAdminIds.includes(admin.id)
  ) || [];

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
          {getTranslation('add_admin_to_organisation')}
        </ModalHeader>
        <ModalBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          {adminsLoading ? (
            <Loading />
          ) : availableAdmins.length === 0 ? (
            <p className="text-[#929496] text-sm text-center py-4">
              {getTranslation('no_available_admins')}
            </p>
          ) : (
            <Select
              label={getTranslation('select_admin')}
              placeholder={getTranslation('choose_admin')}
              selectedKeys={selectedAdminId ? [selectedAdminId] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as string;
                setSelectedAdminId(selected);
              }}
              variant="bordered"
              classNames={{
                trigger: 'dark:bg-[#1F2329]',
                value: 'dark:text-white',
                label: 'dark:text-white',
              }}
            >
              {availableAdmins.map((admin: { id: string; name: string; email: string }) => (
                <SelectItem key={admin.id} value={admin.id}>
                  {admin.name} ({admin.email})
                </SelectItem>
              ))}
            </Select>
          )}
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
            isDisabled={availableAdmins.length === 0}
          >
            {getTranslation('add')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddAdminToOrgModal;

