import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import ControlCard from '@/Components/ControlCard';
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Button,
  Card,
  CardBody,
  useDisclosure,
  Tooltip,
} from '@nextui-org/react';
import { GET_ORGANISATION } from '@/graphql/organisations';
import Loading from '@/Components/Loading';
import useTranslationStore from '@/stores/LanguageStore';
import { useThemeStore } from '@/stores/ThemeStore';
import { cn } from '@/lib/utils';
import { canAssignAdminToSchool } from '@/utils/permissions';
import AddSchoolToOrgModal from '@/pages/Organisations/AddSchoolToOrgModal';
import AddAdminToOrgModal from '@/pages/Organisations/AddAdminToOrgModal';
import RemoveSchoolModal from './RemoveSchoolModal';
import RemoveAdminModal from './RemoveAdminModal';

type School = {
  schoolId: string;
  name: string;
  uniqueId: string;
  imageUrl?: string;
};

type Admin = {
  id: string;
  name: string;
  email: string;
};

type Organisation = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  schools: School[];
  admins: Admin[];
};

const OrganisationDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { dark } = useThemeStore();
  const { language, getTranslation } = useTranslationStore();
  
  const { data, loading, error, refetch } = useQuery(GET_ORGANISATION, {
    variables: { id },
    skip: !id,
  });

  // Modal states
  const addSchoolModal = useDisclosure();
  const addAdminModal = useDisclosure();
  const removeSchoolModal = useDisclosure();
  const removeAdminModal = useDisclosure();
  
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);

  if (loading) return <Loading />;
  if (error) {
    return (
      <div className="p-4 text-red-500">
        {getTranslation('error_loading_data')}: {error.message}
      </div>
    );
  }

  const organisation: Organisation = data?.organisation;

  if (!organisation) {
    return (
      <div className="p-4 text-text-black dark:text-white">
        {getTranslation('organisation_not_found')}
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleRemoveSchool = (school: School) => {
    setSelectedSchool(school);
    removeSchoolModal.onOpen();
  };

  const handleRemoveAdmin = (admin: Admin) => {
    setSelectedAdmin(admin);
    removeAdminModal.onOpen();
  };

  return (
    <div className="flex flex-col gap-y-6 pb-6">
      <ControlCard
        icon="Settings"
        title={getTranslation('organisation_details')}
        neasted={true}
        info="organisationDetailsPageDescription"
      />

      {/* Organisation Info Card */}
      <Card className="dark:bg-[#252A33]">
        <CardBody style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}>
          <div className="flex flex-col gap-y-4">
            <h2 className="text-2xl font-bold text-text-black dark:text-white">
              {organisation.name}
            </h2>
            <div className="flex gap-x-8 text-sm text-[#929496]">
              <span>
                {getTranslation('created_at')}: {formatDate(organisation.createdAt)}
              </span>
              <span>
                {getTranslation('updated_at')}: {formatDate(organisation.updatedAt)}
              </span>
            </div>
            <div className="flex gap-x-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                {organisation.schools?.length || 0} {getTranslation('schools')}
              </span>
              <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">
                {organisation.admins?.length || 0} {getTranslation('admins')}
              </span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Schools Section */}
      <div className="flex flex-col gap-y-4">
        <div 
          className={cn(
            "flex justify-between items-center",
            language === 'ar' ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          <h3 className="text-lg font-bold text-text-black dark:text-white">
            {getTranslation('schools')}
          </h3>
          {canAssignAdminToSchool() && (
            <Button
              color="primary"
              size="sm"
              onPress={addSchoolModal.onOpen}
            >
              + {getTranslation('add_school')}
            </Button>
          )}
        </div>

        <Table
          isHeaderSticky
          classNames={{
            base: 'rounded-lg',
            wrapper: 'rounded-lg bg-white dark:bg-[#252A33] shadow-md',
            tr: 'border-b border-[#292d32]/20',
            th: 'bg-[#52d969]/[0.12] dark:bg-[#1F2329] dark:text-white',
          }}
          style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
        >
          <TableHeader>
            <TableColumn>{getTranslation('school_name')}</TableColumn>
            <TableColumn>{getTranslation('school_number')}</TableColumn>
            {canAssignAdminToSchool() && (
              <TableColumn>{getTranslation('actions')}</TableColumn>
            )}
          </TableHeader>
          <TableBody emptyContent={getTranslation('no_schools_in_organisation')}>
            {(organisation.schools || []).map((school) => (
              <TableRow key={school.schoolId}>
                <TableCell>
                  <span className="text-text-black dark:text-white font-medium">
                    {school.name}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-primary font-medium">
                    #{school.uniqueId}
                  </span>
                </TableCell>
                {canAssignAdminToSchool() && (
                  <TableCell>
                    <Button
                      size="sm"
                      color="danger"
                      variant="flat"
                      onPress={() => handleRemoveSchool(school)}
                    >
                      {getTranslation('remove')}
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Admins Section */}
      <div className="flex flex-col gap-y-4">
        <div 
          className={cn(
            "flex justify-between items-center",
            language === 'ar' ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          <h3 className="text-lg font-bold text-text-black dark:text-white">
            {getTranslation('admins')}
          </h3>
          {canAssignAdminToSchool() && (
            <Button
              color="secondary"
              size="sm"
              onPress={addAdminModal.onOpen}
            >
              + {getTranslation('add_admin')}
            </Button>
          )}
        </div>

        <Table
          isHeaderSticky
          classNames={{
            base: 'rounded-lg',
            wrapper: 'rounded-lg bg-white dark:bg-[#252A33] shadow-md',
            tr: 'border-b border-[#292d32]/20',
            th: 'bg-[#52d969]/[0.12] dark:bg-[#1F2329] dark:text-white',
          }}
          style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
        >
          <TableHeader>
            <TableColumn>{getTranslation('admin_name')}</TableColumn>
            <TableColumn>{getTranslation('email')}</TableColumn>
            {canAssignAdminToSchool() && (
              <TableColumn>{getTranslation('actions')}</TableColumn>
            )}
          </TableHeader>
          <TableBody emptyContent={getTranslation('no_admins_in_organisation')}>
            {(organisation.admins || []).map((admin) => (
              <TableRow key={admin.id}>
                <TableCell>
                  <span className="text-text-black dark:text-white font-medium">
                    {admin.name}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-[#929496]">
                    {admin.email}
                  </span>
                </TableCell>
                {canAssignAdminToSchool() && (
                  <TableCell>
                    <Button
                      size="sm"
                      color="danger"
                      variant="flat"
                      onPress={() => handleRemoveAdmin(admin)}
                    >
                      {getTranslation('remove')}
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Modals */}
      <AddSchoolToOrgModal
        isOpen={addSchoolModal.isOpen}
        onClose={addSchoolModal.onClose}
        organisation={organisation}
        onSuccess={refetch}
      />

      <AddAdminToOrgModal
        isOpen={addAdminModal.isOpen}
        onClose={addAdminModal.onClose}
        organisation={organisation}
        onSuccess={refetch}
      />

      {selectedSchool && (
        <RemoveSchoolModal
          isOpen={removeSchoolModal.isOpen}
          onClose={removeSchoolModal.onClose}
          organisationId={organisation.id}
          school={selectedSchool}
          onSuccess={refetch}
        />
      )}

      {selectedAdmin && (
        <RemoveAdminModal
          isOpen={removeAdminModal.isOpen}
          onClose={removeAdminModal.onClose}
          organisationId={organisation.id}
          admin={selectedAdmin}
          onSuccess={refetch}
        />
      )}
    </div>
  );
};

export default OrganisationDetailsPage;

