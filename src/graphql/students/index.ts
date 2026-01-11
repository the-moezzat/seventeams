import { gql } from "@apollo/client";

// Legacy query for backwards compatibility
export const getStudents = gql`
  query Students {
    admin {
      students {
        studentId
        name
        imageUrl
        device {
          name
        }
      }
    }
  }
`;

// NEW: Paginated students query
export const GET_STUDENTS_PAGINATED = gql`
  query StudentsPaginated(
    $skip: Int
    $take: Int
    $search: String
    $schoolId: String
    $stageId: String
    $gradeId: String
    $sectionId: String
    $includeDeleted: Boolean
  ) {
    students(
      skip: $skip
      take: $take
      search: $search
      schoolId: $schoolId
      stageId: $stageId
      gradeId: $gradeId
      sectionId: $sectionId
      includeDeleted: $includeDeleted
    ) {
      items {
        studentId
        name
        imageUrl
        classalpha
        password
        facilityId
        schoolId
        gradeId
        stageId
        sectionId
        device {
          name
        }
        school {
          schoolId
          name
        }
        stage {
          id
          name
        }
        grade {
          id
          name
        }
        section {
          id
          name
        }
      }
      totalCount
      hasMore
    }
  }
`;

export const createStudent = gql`
  mutation createStudent($data: CreateStudentInput!, $image: Upload) {
    createStudent(data: $data, image: $image) {
      name
      studentId
    }
  }
`;

export const createStudentWithExcel = gql`
  mutation UploadStudentByExcel($file: Upload) {
    uploadStudentByExcel(file: $file)
  }
`;

export const getStudent = gql`
  query Student($studentId: String!) {
    student(id: $studentId) {
      name
      studentId
      facilityId
      imageUrl
      classalpha
      password
      schoolId
      stageId
      gradeId
      sectionId
      school {
        schoolId
        name
      }
      stage {
        id
        name
      }
      grade {
        id
        name
      }
      section {
        id
        name
      }
    }
  }
`;

export const updateStudent = gql`
  mutation Mutation($updateStudentId: String!, $data: UpdateStudentInput!) {
    updateStudent(id: $updateStudentId, data: $data) {
      name
      studentId
      facilityId
      classalpha
      schoolId
      gradeId
      semesterId
      sectionId
      team {
        name
        school {
          name
          schoolId
        }
      }
      class {
        classId
        number
      }
    }
  }
`;

export const deleteStudent = gql`
  mutation DeleteStudent($deleteStudentId: String!) {
    deleteStudent(id: $deleteStudentId) {
      studentId
      name
    }
  }
`;

export const deleteManyStudents = gql`
  mutation DeleteManyStudents($ids: [String!]!) {
    deleteManyStudents(ids: $ids) {
      studentId
    }
  }
`;
