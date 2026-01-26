import { gql } from "@apollo/client";

export const GetUsers = gql`
  query getUsers {
    admin {
      users {
        id
        name
        email
        imageUrl
        organisationsCount
        schoolsCount
        roles {
          name
        }
      }
    }
  }
`;
export const CreateUser = gql`
  mutation CreateUser($data: CreateUserInput!, $image: Upload) {
    createUser(data: $data, image: $image) {
      name
      email
      roles {
        name
      }
    }
  }
`;

export const getUser = gql`
  query getUser($userId: String!) {
    user(id: $userId) {
      imageUrl
      name
      email
      organisationsCount
      schoolsCount
      organisations {
        id
        name
      }
      schools {
        schoolId
        name
      }
      roles {
        name
        id
      }
    }
  }
`;

export const updateUser = gql`
  mutation UpdateUser($updateUserId: String!, $data: UpdateUserInput!) {
    updateUser(id: $updateUserId, data: $data) {
      name
      email
      roles {
        name
      }
    }
  }
`;
export const GetAdmins = gql`
  query getAdmins {
    admin {
      users {
        id
        name
        email
        roles {
          name
        }
      }
    }
  }
`;
export const CreateAdmin = gql`
  mutation CreateAdmin($data: CreateAdminInput!) {
    createAdmin(data: $data) {
      name
      email
      roles {
        name
      }
    }
  }
`;

export const getAdmin = gql`
  query getAdmin($adminId: String!) {
    admin(id: $adminId) {
      name
      email
      roles {
        name
        id
      }
    }
  }
`;

export const updateAdmin = gql`
  mutation UpdateAdmin($updateAdminId: String!, $data: UpdateAdminInput!) {
    updateAdmin(id: $updateAdminId, data: $data) {
      name
      email
      roles {
        name
      }
    }
  }
`;