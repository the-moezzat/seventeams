import { gql } from "@apollo/client";

// Query to get all schools for admin (used in assignment modals)
export const GET_ALL_SCHOOLS = gql`
  query AllSchools {
    admin {
      schools {
        schoolId
        name
        uniqueId
      }
    }
  }
`;

// Query to get all admins (used in assignment modals)
export const GET_ALL_ADMINS = gql`
  query AllAdmins {
    admins {
      id
      name
      email
    }
  }
`;

export const GET_ALL_USERS = gql`
  query AllUsers {
    users {
      id
      name
      email
    }
  }
`;

// Legacy query for backwards compatibility
export const GET_ORGANISATIONS = gql`
  query OrganisationsList {
    organisationsList {
      items {
        id
        name
        createdAt
        deletedAt
      }
    }
  }
`;

// Get single organisation by ID
export const GET_ORGANISATION = gql`
  query Organisation($id: String!) {
    organisation(id: $id) {
      id
      name
      createdAt
      schools {
        schoolId
        name
        uniqueId
      }
      users {
        id
        name
        email
      }
      admins {
        id
        name
        email
      }
    }
  }
`;

// NEW: Paginated organisations query
export const GET_ORGANISATIONS_PAGINATED = gql`
  query OrganisationsPaginated(
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    organisations(
      skip: $skip
      take: $take
      search: $search
      includeDeleted: $includeDeleted
    ) {
      items {
        id
        name
        createdAt
        deletedAt
        schools {
          schoolId
          name
        }
        users {
          id
          name
          email
        }
        admins {
          id
          name
          email
        }
      }
      totalCount
      hasMore
    }
  }
`;

export const GET_ORGANISATION_DETAILS = gql`
  query Organisation($organisationId: String!) {
    organisation(id: $organisationId) {
      id
      name
      createdAt
      schools {
        schoolId
        name
        uniqueId
      }
      users {
        id
        name
        email
      }
      admins {
        id
        name
        email
      }
    }
  }
`;

export const CREATE_ORGANISATION = gql`
  mutation CreateOrganisation($name: String!) {
    createOrganisation(name: $name) {
      id
      name
    }
  }
`;

export const UPDATE_ORGANISATION = gql`
  mutation UpdateOrganisation($id: String!, $name: String!) {
    updateOrganisation(id: $id, name: $name) {
      id
      name
    }
  }
`;

export const DELETE_ORGANISATION = gql`
  mutation DeleteOrganisation($id: String!) {
    deleteOrganisation(id: $id) {
      id
    }
  }
`;

export const ADD_SCHOOL_TO_ORGANISATION = gql`
  mutation AddSchoolToOrganisation($organisationId: String!, $schoolId: String!) {
    addSchoolToOrganisation(organisationId: $organisationId, schoolId: $schoolId) {
      id
      name
      schools {
        schoolId
        name
      }
    }
  }
`;

export const REMOVE_SCHOOL_FROM_ORGANISATION = gql`
  mutation RemoveSchoolFromOrganisation($organisationId: String!, $schoolId: String!) {
    removeSchoolFromOrganisation(organisationId: $organisationId, schoolId: $schoolId) {
      id
      name
      schools {
        schoolId
        name
      }
    }
  }
`;

export const ADD_USER_TO_ORGANISATION = gql`
  mutation AddUserToOrganisation($organisationId: String!, $userId: String!) {
    addUserToOrganisation(organisationId: $organisationId, userId: $userId) {
      id
      name
      users {
        id
        name
        email
      }
    }
  }
`;

export const REMOVE_USER_FROM_ORGANISATION = gql`
  mutation RemoveUserFromOrganisation($organisationId: String!, $userId: String!) {
    removeUserFromOrganisation(organisationId: $organisationId, userId: $userId) {
      id
      name
      users {
        id
        name
        email
      }
    }
  }
`;

export const ADD_USER_TO_SCHOOL = gql`
  mutation AddUserToSchool($userId: String!, $schoolId: String!) {
    addUserToSchool(userId: $userId, schoolId: $schoolId) {
      schoolId
      name
    }
  }
`;

export const REMOVE_USER_FROM_SCHOOL = gql`
  mutation RemoveUserFromSchool($userId: String!, $schoolId: String!) {
    removeUserFromSchool(userId: $userId, schoolId: $schoolId) {
      schoolId
      name
    }
  }
`;

export const ADD_ADMIN_TO_ORGANISATION = gql`
  mutation AddAdminToOrganisation($organisationId: String!, $adminId: String!) {
    addAdminToOrganisation(organisationId: $organisationId, adminId: $adminId) {
      id
      name
      admins {
        id
        name
        email
      }
    }
  }
`;

export const REMOVE_ADMIN_FROM_ORGANISATION = gql`
  mutation RemoveAdminFromOrganisation($organisationId: String!, $adminId: String!) {
    removeAdminFromOrganisation(organisationId: $organisationId, adminId: $adminId) {
      id
      name
      admins {
        id
        name
        email
      }
    }
  }
`;

export const ADD_ADMIN_TO_SCHOOL = gql`
  mutation AddAdminToSchool($adminId: String!, $schoolId: String!) {
    addAdminToSchool(adminId: $adminId, schoolId: $schoolId) {
      schoolId
      name
    }
  }
`;

export const REMOVE_ADMIN_FROM_SCHOOL = gql`
  mutation RemoveAdminFromSchool($adminId: String!, $schoolId: String!) {
    removeAdminFromSchool(adminId: $adminId, schoolId: $schoolId) {
      schoolId
      name
    }
  }
`;
