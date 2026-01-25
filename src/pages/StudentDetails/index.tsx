import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { Button } from "@nextui-org/react";
import ControlCard from "@/Components/ControlCard";
import Loading from "@/Components/Loading";
import useTranslationStore from "@/stores/LanguageStore";
import { getStudent } from "@/graphql/students";
import StudentDashboard from "./StudentDashboard";
import StudentSessions from "./StudentSessions";

// Icons
const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

type TabType = "dashboard" | "sessions";

const StudentDetailsPage = () => {
  const { id: studentId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // State
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");

  // Query student details
  const { data: studentData, loading: studentLoading } = useQuery(getStudent, {
    variables: { studentId },
    skip: !studentId,
  });

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
  }, []);

  const student = studentData?.student;

  const tabs = [
    { key: "dashboard", label: getTranslation("student_dashboard") },
    { key: "sessions", label: getTranslation("sessions") },
  ];

  if (studentLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loading />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">{getTranslation("student_not_found")}</p>
        <Button className="mt-4" onPress={() => navigate("/students")}>
          {getTranslation("back_to_students")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <ControlCard
        icon="Students"
        title={student.name}
        neasted={true}
        info="studentDetailsPageDescription"
      />

      <div className="flex-1 px-6 py-5" style={{ direction: isRTL ? "rtl" : "ltr" }}>
        {/* Back button and student info */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/students")}
            className={`
              w-10 h-10 rounded-xl
              flex items-center justify-center
              bg-gray-100 dark:bg-white/5
              text-gray-600 dark:text-gray-400
              hover:bg-primary/10 hover:text-primary
              transition-all duration-200
              ${isRTL ? "rotate-180" : ""}
            `}
          >
            <BackIcon />
          </button>
          
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center text-primary">
              <UserIcon />
            </div>
            
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                {student.name}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">
                  #{student.facilityId}
                </span>
                {student.school?.name && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {student.school.name}
                  </span>
                )}
                {student.grade?.name && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    • {getTranslation(student.grade.name)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key as TabType)}
              className={`
                px-5 py-2.5 rounded-xl
                font-medium text-sm
                whitespace-nowrap
                transition-all duration-200
                ${activeTab === tab.key
                  ? "bg-gradient-to-r from-primary to-emerald-400 text-white shadow-md shadow-primary/30"
                  : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab Content */}
        {activeTab === "dashboard" && studentId && (
          <StudentDashboard studentId={studentId} />
        )}

        {/* Sessions Tab Content */}
        {activeTab === "sessions" && studentId && (
          <StudentSessions studentId={studentId} />
        )}
      </div>
    </div>
  );
};

export default StudentDetailsPage;
