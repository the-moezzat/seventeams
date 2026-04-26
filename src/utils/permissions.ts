/**
 * Permission Helper Utilities
 * 
 * Handles permission checks for the application.
 * Permissions are stored in localStorage after login.
 */

import { AUTH_TOKEN_KEY } from "@/constants/authStorage";

export type Permission =
  | 'superadmin'
  | 'list_org'
  | 'create_org'
  | 'update_org'
  | 'delete_org'
  | 'admin_assign_school'
  | 'isDevicesAccess'
  | 'isStudentsAccess'
  | 'isReportsAccess'
  | 'isLogsAccess'
  | 'isRolesAccess'
  | 'isUsersAccess'
  | 'isCoursesAccsess'
  | 'isCertificatesAccess'
  | 'isDashboardAccess'
  | 'isLibraryAccess'
  | 'isSchoolAccess'
  | 'isOrganisationsAccess';

/**
 * Check if the current user has a specific permission
 * @param permission - The permission to check
 * @returns boolean indicating if user has the permission
 */
export const hasPermission = (permission: Permission): boolean => {
  // Superadmin check - if user is admin, they have all permissions
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  
  if (isAdmin) {
    return true;
  }

  // Special permission mappings
  switch (permission) {
    case 'superadmin':
      return isAdmin;
    
    case 'list_org':
    case 'create_org':
    case 'update_org':
    case 'delete_org':
    case 'admin_assign_school':
      // These permissions are only available to superadmins for now
      // Can be extended when backend adds these specific permissions
      return isAdmin || localStorage.getItem('isOrganisationsAccess') === 'true';
    
    case 'isOrganisationsAccess':
      // Organisation access - available to superadmins or users with specific permission
      return isAdmin || localStorage.getItem('isOrganisationsAccess') === 'true';
    
    default:
      // Check localStorage for the permission
      return localStorage.getItem(permission) === 'true';
  }
};

/**
 * Check if user has any of the specified permissions
 * @param permissions - Array of permissions to check
 * @returns boolean indicating if user has any of the permissions
 */
export const hasAnyPermission = (permissions: Permission[]): boolean => {
  return permissions.some(permission => hasPermission(permission));
};

/**
 * Check if user has all of the specified permissions
 * @param permissions - Array of permissions to check
 * @returns boolean indicating if user has all permissions
 */
export const hasAllPermissions = (permissions: Permission[]): boolean => {
  return permissions.every(permission => hasPermission(permission));
};

/**
 * Check if user can view organisations tab
 * Shows if user has superadmin OR list_org permission
 */
export const canViewOrganisations = (): boolean => {
  // return hasAnyPermission(['superadmin', 'list_org', 'isOrganisationsAccess']);
  return localStorage.getItem(`canAccessOrganisation`) === 'true';

};

/**
 * Check if user can create organisations
 */
export const canCreateOrganisation = (): boolean => {
  return localStorage.getItem(`canCreateOrganisation`) === 'true';
};

/**
 * Check if user can update organisations
 */
export const canUpdateOrganisation = (): boolean => {
  return localStorage.getItem(`canUpdateOrganisation`) === 'true';
};

/**
 * Check if user can delete organisations
 */
export const canDeleteOrganisation = (): boolean => {
  return localStorage.getItem(`canUpdateOrganisation`) === 'true';
};

/**
 * Check if user can manage admin/school assignments
 */
export const canAssignAdminToSchool = (): boolean => {
  return localStorage.getItem(`canUpdateSchool`) === 'true';
};

/**
 * Get current user's role name
 */
export const getCurrentRole = (): string => {
  if (localStorage.getItem('isAdmin') === 'true') {
    return 'Admin';
  }
  return localStorage.getItem('roleName') || 'User';
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem(AUTH_TOKEN_KEY);
};

/**
 * Clear all auth-related items from localStorage
 */
export const clearAuthData = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem("sevenTeamAuth");
  localStorage.removeItem('isAdmin');
  localStorage.removeItem('roleName');
  localStorage.removeItem('isDevicesAccess');
  localStorage.removeItem('isStudentsAccess');
  localStorage.removeItem('isReportsAccess');
  localStorage.removeItem('isLogsAccess');
  localStorage.removeItem('isRolesAccess');
  localStorage.removeItem('isUsersAccess');
  localStorage.removeItem('isCoursesAccsess');
  localStorage.removeItem('isCertificatesAccess');
  localStorage.removeItem('isDashboardAccess');
  localStorage.removeItem('isLibraryAccess');
  localStorage.removeItem('isSchoolAccess');
  localStorage.removeItem('isOrganisationsAccess');
};

