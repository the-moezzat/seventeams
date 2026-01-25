import { gql } from "@apollo/client";

export const CreateSchools = gql`
  mutation CreateSchool($data: CreateSchoolInput!, $image: Upload) {
    createSchool(data: $data, image: $image) {
      schoolId
      uniqueId
      imageUrl
    }
  }
`;

// Legacy query for backwards compatibility
export const getSchools = gql`
  query Schools {
    admin {
      schools {
        schoolId
        imageUrl
        name
        uniqueId
      }
    }
  }
`;

// NEW: Paginated schools query
export const GET_SCHOOLS_PAGINATED = gql`
  query SchoolsPaginated(
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    schools(
      skip: $skip
      take: $take
      search: $search
      includeDeleted: $includeDeleted
    ) {
      items {
        schoolId
        name
        uniqueId
        imageUrl
        studentsCount
        createdAt
        deletedAt
      }
      totalCount
      hasMore
    }
  }
`;

export const getLatestSchool = gql`
  query LatestSchool {
    latestSchool {
      uniqueId
    }
  }
`;

export const getSchool = gql`
  query School($schoolId: String!) {
    school(schoolId: $schoolId) {
      schoolId
      imageUrl
      name
      uniqueId
      createdAt
      teams {
        teamId
        name
      }
    }
  }
`;

// NEW: School with academic structure
export const GET_SCHOOL_DETAILS = gql`
  query SchoolDetails($schoolId: String!) {
    school(schoolId: $schoolId) {
      schoolId
      imageUrl
      name
      uniqueId
      createdAt
      teams {
        teamId
        name
        classes {
          classId
          number
        }
      }
      grades {
        id
        name
        createdAt
      }
      semesters {
        id
        name
        createdAt
      }
      sections {
        id
        name
        createdAt
      }
    }
  }
`;

export const updateSchool = gql`
  mutation UpdateSchool($schoolId: String, $data: UpdateSchoolInput!) {
    updateSchool(schoolId: $schoolId, data: $data) {
      schoolId
      name
    }
  }
`;

export const deleteSchool = gql`
  mutation DeleteSchool($schoolId: String) {
    deleteSchool(schoolId: $schoolId) {
      schoolId
      name
    }
  }
`;

// ============ GRADES ============

export const GET_GRADES = gql`
  query Grades(
    $schoolId: String!
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    grades(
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

export const CREATE_GRADE = gql`
  mutation CreateGrade($data: CreateGradeInput!) {
    createGrade(data: $data) {
      id
      name
      schoolId
    }
  }
`;

export const UPDATE_GRADE = gql`
  mutation UpdateGrade($id: String!, $data: UpdateGradeInput!) {
    updateGrade(id: $id, data: $data) {
      id
      name
    }
  }
`;

export const DELETE_GRADE = gql`
  mutation DeleteGrade($id: String!) {
    deleteGrade(id: $id) {
      id
      name
    }
  }
`;

// ============ SEMESTERS ============

export const GET_SEMESTERS = gql`
  query Semesters(
    $schoolId: String!
    $skip: Int
    $take: Int
    $search: String
    $includeDeleted: Boolean
  ) {
    semesters(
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

export const CREATE_SEMESTER = gql`
  mutation CreateSemester($data: CreateSemesterInput!) {
    createSemester(data: $data) {
      id
      name
      schoolId
    }
  }
`;

export const UPDATE_SEMESTER = gql`
  mutation UpdateSemester($id: String!, $data: UpdateSemesterInput!) {
    updateSemester(id: $id, data: $data) {
      id
      name
    }
  }
`;

export const DELETE_SEMESTER = gql`
  mutation DeleteSemester($id: String!) {
    deleteSemester(id: $id) {
      id
      name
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

// ============ SCHOOL DASHBOARD ============

export const GET_SCHOOL_DASHBOARD = gql`
  query SchoolDashboard($schoolId: String!) {
    schoolDashboard(schoolId: $schoolId) {
      school {
        schoolId
        name
        uniqueId
      }
      cards {
        totalStudents
        activeStudents
        totalExperiments
        avgProgress
        totalTrainingTime
        certificatesIssued
        avgPracticalGrade
        avgTheoreticalGrade
        avgVRTimePerStudent
      }
      lineCharts {
        studentsOverTime {
          label
          value
        }
        experimentsOverTime {
          label
          value
        }
        trainingTimeOverTime {
          label
          value
        }
        weeklyUsage {
          label
          value
        }
      }
      pieCharts {
        studentsByGrade {
          stageName
          gradeName
          label
          value
          percentage
        }
        studentsBySection {
          label
          value
          percentage
        }
        experimentCompletion {
          label
          value
          percentage
        }
        studentPerformance {
          label
          value
          percentage
        }
      }
      barCharts {
        experimentsByChapter {
          label
          value
        }
        avgGradesByExperiment {
          label
          value
        }
        topStudentsByProgress {
          label
          value
        }
        usageVsPerformance {
          label
          vrTime
          avgGrade
        }
      }
      segmentation {
        highPerformers {
          count
          percentage
          avgVRUsage
          improvementRate
          students {
            studentId
            name
            avgProgress
            avgGrade
            totalVRTime
          }
        }
        average {
          count
          percentage
          avgVRUsage
          improvementRate
        }
        atRisk {
          count
          percentage
          avgVRUsage
          improvementRate
        }
      }
      engagement {
        vrSessionsPerStudent
        weeklyActiveStudents
        totalSessions
        peakUsageHours {
          hour
          label
          sessions
        }
      }
      difficultyIndex {
        experimentId
        experimentName
        avgGrade
        avgTimeSpent
        difficultyScore
        attemptCount
      }
    }
  }
`;
