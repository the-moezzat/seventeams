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

// Bulk create students from Excel file
export const BULK_CREATE_STUDENTS = gql`
  mutation BulkCreateStudents($file: Upload!) {
    bulkCreateStudents(file: $file) {
      successCount
      failedCount
      errors
      students {
        studentId
        name
        facilityId
      }
    }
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
      sectionId
      stageId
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

// ============ STUDENT DASHBOARD ============

export const GET_STUDENT_DASHBOARD = gql`
  query StudentDashboard($studentId: String!) {
    studentDashboard(studentId: $studentId) {
      student {
        studentId
        name
        facilityId
      }
      cards {
        totalSessions
        avgPracticalGrade
        avgTheoreticalGrade
        totalVRTime
        completionRate
        totalExperiments
        completedExperiments
        currentStreak
        bestStreak
      }
      charts {
        progressRing {
          completionPercentage
          completed
          total
        }
        gradeTrend {
          date
          practicalGrade
          theoreticalGrade
          avgGrade
          experimentName
        }
        timeVsGradeScatter {
          experimentName
          timeSpent
          avgGrade
        }
        weeklyActivity {
          label
          value
        }
        experimentOpens {
          label
          value
        }
      }
      experimentPerformance {
        experimentName
        chapterName
        courseName
        practicalGrade
        theoreticalGrade
        avgGrade
        timeSpent
        progress
      }
      strengthsWeaknesses {
        strongSubjects {
          subjectName
          avgGrade
          experimentCount
        }
        weakSubjects {
          subjectName
          avgGrade
        }
        masteryExperiments {
          experimentName
          timeSpent
          avgGrade
          insight
        }
        confusionExperiments {
          experimentName
          timeSpent
          avgGrade
          insight
        }
        radarChart {
          subject
          score
        }
        insights {
          type
          title
          description
          metric
        }
      }
      learningPatterns {
        preferredTimeOfDay
        avgSessionDuration
        practicalVsTheoretical {
          practicalAvg
          theoreticalAvg
          difference
          stronger
        }
        improvementRate
        consistencyScore
      }
    }
  }
`;

// ============ STUDENT SESSIONS ============

export const GET_STUDENT_SESSIONS = gql`
  query StudentSessions(
    $studentId: String!
    $startedAtFrom: DateTime
    $startedAtTo: DateTime
    $endedAtFrom: DateTime
    $endedAtTo: DateTime
    $skip: Int
    $take: Int
  ) {
    studentSessions(
      studentId: $studentId
      startedAtFrom: $startedAtFrom
      startedAtTo: $startedAtTo
      endedAtFrom: $endedAtFrom
      endedAtTo: $endedAtTo
      skip: $skip
      take: $take
    ) {
      sessions {
        id
        experimentName
        startedAt
        endedAt
        duration
        practicalGrade
        theoreticalGrade
      }
      total
      hasMore
    }
  }
`;
