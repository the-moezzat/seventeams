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
import { ADD_SCHOOL_TO_ORGANISATION, GET_ALL_SCHOOLS } from '@/graphql/organisations';
import useTranslationStore from '@/stores/LanguageStore';
import { toast } from 'sonner';
import Loading from '@/Components/Loading';

type Organisation = {
  id: string;
  name: string;
  schools: { schoolId: string; name: string }[];
};

type AddSchoolToOrgModalProps = {
  isOpen: boolean;
  onClose: () => void;
  organisation: Organisation;
  onSuccess: () => void;
};

const AddSchoolToOrgModal = ({ 
  isOpen, 
  onClose, 
  organisation, 
  onSuccess 
}: AddSchoolToOrgModalProps) => {
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('');
  const { language, getTranslation } = useTranslationStore();

  const { data: schoolsData, loading: schoolsLoading } = useQuery(GET_ALL_SCHOOLS);

  const [addSchool, { loading }] = useMutation(ADD_SCHOOL_TO_ORGANISATION, {
    onCompleted: () => {
      toast.success(getTranslation('school_added_to_organisation'));
      setSelectedSchoolId('');
      onSuccess();
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = () => {
    if (!selectedSchoolId) {
      toast.error(getTranslation('select_school'));
      return;
    }

    addSchool({
      variables: { 
        organisationId: organisation.id, 
        schoolId: selectedSchoolId 
      },
    });
  };

  const handleClose = () => {
    setSelectedSchoolId('');
    onClose();
  };

  // Filter out schools already in the organisation
  const existingSchoolIds = organisation.schools?.map(s => s.schoolId) || [];
  const availableSchools = schoolsData?.admin?.schools?.filter(
    (school: { schoolId: string }) => !existingSchoolIds.includes(school.schoolId)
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
          {getTranslation('add_school_to_organisation')}
        </ModalHeader>
        <ModalBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          {schoolsLoading ? (
            <Loading />
          ) : availableSchools.length === 0 ? (
            <p className="text-[#929496] text-sm text-center py-4">
              {getTranslation('no_available_schools')}
            </p>
          ) : (
            <Select
              label={getTranslation('select_school')}
              placeholder={getTranslation('choose_school')}
              selectedKeys={selectedSchoolId ? [selectedSchoolId] : []}
              onSelectionChange={(keys) => {
                const selected = Array.from(keys)[0] as string;
                setSelectedSchoolId(selected);
              }}
              variant="bordered"
              classNames={{
                trigger: 'dark:bg-[#1F2329]',
                value: 'dark:text-white',
                label: 'dark:text-white',
              }}
            >
              {availableSchools.map((school: { schoolId: string; name: string; uniqueId: string }) => (
                <SelectItem key={school.schoolId} value={school.schoolId}>
                  {school.name} (#{school.uniqueId})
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
            isDisabled={availableSchools.length === 0}
          >
            {getTranslation('add')}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default AddSchoolToOrgModal;

