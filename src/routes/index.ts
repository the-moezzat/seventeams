import HeadsetsPage from "../pages/Headset";
import CoursesPage from "../pages/Courses";
import CoursePage from "../pages/CoursePage";
import StudentsPage from "../pages/Students";
import CreateStudent from "../pages/CreateStudent";
import LibraryPage from "../pages/LibraryPage";
import UserLibaryPage from "../pages/UserLibraryPage";
import CertificatesPage from "../pages/Certificates";
import GeneralSettingsPage from "../pages/Settings";
import AdminsPage from "../pages/Admins";
import CreateAdmin from "../pages/CreateAdmin";
import RolesPage from "../pages/Roles";
import HeadsetPage from "../pages/HeadsetPage";
import UpdateAdmin from "../pages/UpdateAdmin";
import CreateRolePage from "../pages/CreateRole";
import UpdateRolePage from "../pages/UpdateRole";
import Dashboard from "../pages/Dashboard";
import ReportsPage from "../pages/ReportsPage";
import StudentsReports from "../pages/StudentsReports";
import StudentReportsPage from "../pages/StudentReportPage";
import StagesReportsPage from "../pages/StagesReportsPage";
import StageReportPage from "../pages/StageReportPage";
import ClassesReportsPage from "../pages/ClassesReportsPage";
import ClassReportPage from "../pages/ClassReportPage";
import LogsPage from "../pages/LogsPage";
import SchoolsPage from "../pages/SchoolsPage";
import StagesPage from "../pages/StagesPage";
import GradesPage from "../pages/GradesPage";
import SemestersPage from "../pages/SemestersPage";
import CreateSchool from "../pages/CreateSchool";
import UpdateSchool from "../pages/UpdateSchool";
import SchoolReports from "../pages/SchoolReports";
import SchoolReport from "../pages/SchoolReport";
import UpdateStudent from "../pages/UpdateStudent";
import SchoolDetailsPage from "../pages/SchoolDetails";
import StudentDetailsPage from "../pages/StudentDetails";
import AdminDetailsPage from "../pages/AdminDetails";
import PicturePage from "../pages/StudentPicturesPage";
import VideosCard from "../pages/VideosCard";
import OrganisationsPage from "../pages/Organisations";
import OrganisationDetailsPage from "../pages/OrganisationDetails";
import { ElementType } from "react";

type AppRoute = {
  path: string;
  component: ElementType;
};

const routes: AppRoute[] = [
  // Headsets
  { path: "/headsets", component: HeadsetsPage },
  { path: "/headsets/:mac", component: HeadsetPage },

  // Courses
  { path: "/courses", component: CoursesPage },
  { path: "/courses/:course", component: CoursePage },

  // Students
  { path: "/students", component: StudentsPage },
  { path: "/students/create", component: CreateStudent },
  { path: "/students/update/:id", component: UpdateStudent },
  { path: "/students/:id", component: StudentDetailsPage },

  // Schools
  { path: "/schools", component: SchoolsPage },
  { path: "/schools/create", component: CreateSchool },
  { path: "/schools/update/:id", component: UpdateSchool },
  { path: "/schools/:id", component: SchoolDetailsPage },

  // Stages
  { path: "/stages", component: StagesPage },
  // { path: "/stages/create", component: CreateStage },
  // { path: "/stages/update/:id", component: UpdateStage },

  // Grades
  { path: "/grades", component: GradesPage },
  // { path: "/grades/create", component: CreateGrade },
  // { path: "/grades/update/:id", component: UpdateGrade },

  // Semesters
  { path: "/semesters", component: SemestersPage },
  // { path: "/semesters/create", component: CreateSemester },
  // { path: "/semesters/update/:id", component: UpdateSemester },

  // Organisations
  { path: "/organisations", component: OrganisationsPage },
  { path: "/organisations/:id", component: OrganisationDetailsPage },

  // Library
  { path: "/library", component: LibraryPage },
  { path: "/library/students/:id", component: UserLibaryPage },
  { path: "/library/students/:id/pictures", component: PicturePage },
  { path: "/library/students/:id/videos", component: VideosCard },

  // Certificates
  { path: "/certificates", component: CertificatesPage },

  // Settings
  { path: "/settings", component: GeneralSettingsPage },
  { path: "/settings/admins", component: AdminsPage },
  { path: "/settings/admins/create", component: CreateAdmin },
  { path: "/settings/admins/update/:id", component: UpdateAdmin },
  { path: "/settings/admins/:id", component: AdminDetailsPage },
  { path: "/settings/roles", component: RolesPage },
  { path: "/settings/roles/create", component: CreateRolePage },
  { path: "/settings/roles/update/:id", component: UpdateRolePage },

  // Dashboard
  { path: "/dashboard", component: Dashboard },

  // Reports
  { path: "/reports", component: ReportsPage },
  { path: "/reports/students", component: StudentsReports },
  { path: "/reports/students/:id", component: StudentReportsPage },
  { path: "/reports/stages", component: StagesReportsPage },
  { path: "/reports/stages/:stage", component: StageReportPage },
  { path: "/reports/classes", component: ClassesReportsPage },
  { path: "/reports/classes/:stage/:class", component: ClassReportPage },
  { path: "/reports/schools", component: SchoolReports },
  { path: "/reports/schools/:id", component: SchoolReport },

  // Logs
  { path: "/logs", component: LogsPage },
];

export default routes;
