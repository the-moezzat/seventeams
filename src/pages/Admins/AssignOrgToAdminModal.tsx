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
import { ADD_ADMIN_TO_ORGANISATION, GET_ORGANISATIONS } from '@/graphql/organisations';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';
import Loading from '@/Components/Loading';

type User = {
  id: string;
  name: string;
  organisations?: { id: string; name: string }[];
};

type AssignOrgToAdminModalProps = {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  onSuccess: () => void;
};

const AssignOrgToAdminModal = ({ 
  isOpen, 
  onClose, 
  user, 
  onSuccess 
}: AssignOrgToAdminModalProps) => {
  const [selectedOrgId, setSelectedOrgId] = useState<string>('');
  const { language, getTranslation } = useTranslationStore();

  const { data: orgsData, loading: orgsLoading } = useQuery(GET_ORGANISATIONS);

  const [addAdminToOrg, { loading }] = useMutation(ADD_ADMIN_TO_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('admin_assigned_to_organisation'));
      setSelectedOrgId('');
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!selectedOrgId) {
      toast.error(getTranslation('select_organisation'));
      return;
    }

    addAdminToOrg({
      variables: { 
        organisationId: selectedOrgId,
        adminId: user.id, 
      },
    });
  };

  const handleClose = () => {
    setSelectedOrgId('');
    onClose();
  };

  // Filter out orgs user is already assigned to
  const existingOrgIds = user.organisations?.map(o => o.id) || [];
  const availableOrgs = orgsData?.organisations?.filter(
    (org: { id: string }) => !existingOrgIds.includes(org.id)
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
          {getTranslation('assign_org_to_admin').replace('{name}', user.name)}
        </ModalHeader>
        <ModalBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          {orgsLoading ? (
            <Loading />
          ) : availableOrgs.length === 0 ? (
            <p className="text-[#929496] text-sm text-center py-4">
              {getTranslation('no_available_organisations')}
            </p>
          ) : (
            <Select
              label={getTranslation('select_organisation')}
              placeholder={getTranslation('choose_organisation')}
              selectedKeys={selectedOrgId ? [selectedOrgId] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as string;
                setSelectedOrgId(selected);
              }}
              variant="bordered"
              classNames={{
                trigger: 'dark:bg-[#1F2329]',
                value: 'dark:text-white',
                label: 'dark:text-white',
              }}
            >
              {availableOrgs.map((org: { id: string; name: string }) => (
                <SelectItem key={org.id} value={org.id}>
                  {org.name}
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
            isDisabled={availableOrgs.length === 0}
          >
            {getTranslation('assign')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AssignOrgToAdminModal;

