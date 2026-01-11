import { gql } from "@apollo/client";

export const GET_STAGES = gql`
  query StagesPaginated(
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    stages(
      skip: $skip
      take: $take
      search: $search
      includeDeleted: $includeDeleted
    ) {
      items {
        id
        name
        grades {
          id
          name
        }
        createdAt
      }
      totalCount
      hasMore
    }
  }
`;

export const GET_GRADES = gql`
  query GradesPaginated(
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    grades(
      skip: $skip
      take: $take
      search: $search
      includeDeleted: $includeDeleted
    ) {
      items {
        id
        name
        stageId
        createdAt
        deletedAt
      }
      totalCount
      hasMore
    }
  }
`;

// ============ SEMESTERS ============

export const GET_SEMESTERS = gql`
  query SemestersPaginated(
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    semesters(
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
      }
      totalCount
      hasMore
    }
  }
`;

// ============ SECTIONS ============

export const GET_SECTIONS = gql`
  query Sections(
    $schoolId: String!
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    sections(
      schoolId: $schoolId
      skip: $skip
      take: $take
      search: $search
      includeDeleted: $includeDeleted
    ) {
      items {
        id
        name
        schoolId
        createdAt
        deletedAt
      }
      totalCount
      hasMore
    }
  }
`;

export const CREATE_SECTION = gql`
  mutation CreateSection($data: CreateSectionInput!) {
    createSection(data: $data) {
      id
      name
      schoolId
    }
  }
`;

export const UPDATE_SECTION = gql`
  mutation UpdateSection($id: String!, $data: UpdateSectionInput!) {
    updateSection(id: $id, data: $data) {
      id
      name
    }
  }
`;

export const DELETE_SECTION = gql`
  mutation DeleteSection($id: String!) {
    deleteSection(id: $id) {
      id
      name
    }
  }
`;
