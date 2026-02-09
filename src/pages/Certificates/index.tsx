import { useState, useRef } from "react";
import ControlCard from "@/Components/ControlCard";
import useTranslationStore from "@/stores/LanguageStore";
import { cn } from "@/lib/utils";
import {
  FormInput,
  ReadOnlyField,
  InfiniteStudentSelect,
  SubjectSelect,
  CertificatePreview,
  CertificateActions,
  FilterSelect,
  useSchoolsFilter,
  useStagesFilter,
  useGradesFilter,
  type StudentOption,
  type SubjectOption,
  type FilterOption,
} from "./components";

const CertificatesPage = () => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  // Filter state
  const [selectedSchool, setSelectedSchool] = useState<FilterOption | null>(
    null,
  );
  const [selectedStage, setSelectedStage] = useState<FilterOption | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<FilterOption | null>(null);

  // Load filter options
  const { schools, loading: schoolsLoading } = useSchoolsFilter();
  const {
    stages,
    stagesWithGrades,
    loading: stagesLoading,
  } = useStagesFilter();
  const { grades, loading: gradesLoading } = useGradesFilter(
    stagesWithGrades,
    selectedStage?.id,
  );

  // Form state
  const [selectedStudent, setSelectedStudent] = useState<StudentOption | null>(
    null,
  );
  const [selectedSubject, setSelectedSubject] = useState<SubjectOption | null>(
    null,
  );
  const [managerName, setManagerName] = useState("");
  const [teacherName, setTeacherName] = useState("");

  // Ref for certificate preview (used for print/download)
  const certificateRef = useRef<HTMLDivElement>(null);

  // Auto-fill school name from selected student
  const schoolName = selectedStudent?.schoolName || "";

  // Check if certificate is ready for print/download
  const isCertificateReady =
    selectedStudent && selectedSubject && managerName && teacherName;

  // Handle filter changes - reset dependent filters and student
  const handleSchoolChange = (school: FilterOption | null) => {
    setSelectedSchool(school);
    setSelectedStudent(null);
  };

  const handleStageChange = (stage: FilterOption | null) => {
    setSelectedStage(stage);
    setSelectedGrade(null);
    setSelectedStudent(null);
  };

  const handleGradeChange = (grade: FilterOption | null) => {
    setSelectedGrade(grade);
    setSelectedStudent(null);
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <ControlCard
        icon="Certificates"
        title="sidebar-certificates"
        neasted={false}
        info="certificatePageDescription"
      />

      {/* Main Content */}
      <div
        className="flex-1 px-4 md:px-6 py-4 md:py-6"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}
          <div className="mb-4 md:mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
              {getTranslation("certificate_info")}
            </h1>
            <p className="mt-1 text-xs md:text-sm text-gray-500 dark:text-gray-400">
              {getTranslation("fill_certificate_details") ||
                "Fill in the details to generate a certificate"}
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
            {/* Left Column - Form */}
            <div
              className={cn(
                "bg-white/70 dark:bg-[#1e2330]/80",
                "backdrop-blur-xl",
                "rounded-xl md:rounded-2xl",
                "border border-gray-200/50 dark:border-gray-700/30",
                "p-4 md:p-6",
              )}
            >
              <div className="space-y-4 md:space-y-5">
                {/* Row 0: Filter dropdowns - School, Stage, Grade */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                  <FilterSelect
                    label="school"
                    placeholder="select_school"
                    selectedOption={selectedSchool}
                    onSelect={handleSchoolChange}
                    options={schools}
                    loading={schoolsLoading}
                  />
                  <FilterSelect
                    label="stage"
                    placeholder="select_stage"
                    selectedOption={selectedStage}
                    onSelect={handleStageChange}
                    options={stages}
                    loading={stagesLoading}
                  />
                  <FilterSelect
                    label="grade"
                    placeholder="select_grade"
                    selectedOption={selectedGrade}
                    onSelect={handleGradeChange}
                    options={grades}
                    loading={gradesLoading}
                    disabled={!selectedStage}
                  />
                </div>

                {/* Row 1: Student Select + School Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  <InfiniteStudentSelect
                    selectedStudent={selectedStudent}
                    onSelect={setSelectedStudent}
                    schoolId={selectedSchool?.id}
                    stageId={selectedStage?.id}
                    gradeId={selectedGrade?.id}
                  />
                  <ReadOnlyField
                    label="school_name"
                    value={schoolName}
                    placeholder={getTranslation("auto_filled") || "Auto-filled"}
                  />
                </div>

                {/* Row 2: Student ID + Subject */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  <ReadOnlyField
                    label="student_number"
                    value={selectedStudent?.facilityId || ""}
                    placeholder="0000"
                  />
                  <SubjectSelect
                    selectedSubject={selectedSubject}
                    onSelect={setSelectedSubject}
                  />
                </div>

                {/* Row 3: Manager Name + Teacher Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  <FormInput
                    label="head"
                    value={managerName}
                    onChange={setManagerName}
                    placeholder="enter_head_name"
                  />
                  <FormInput
                    label="teacher"
                    value={teacherName}
                    onChange={setTeacherName}
                    placeholder="enter_teacher_name"
                  />
                </div>

                {/* Student Details Summary */}
                {selectedStudent && (
                  <div
                    className={cn(
                      "p-3 md:p-4 rounded-xl",
                      "bg-gradient-to-r from-primary/5 to-emerald-500/5",
                      "dark:from-primary/10 dark:to-emerald-500/10",
                      "border border-primary/10 dark:border-primary/20",
                    )}
                  >
                    <h3 className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 md:mb-3">
                      {getTranslation("student_details") || "Student Details"}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                      <div>
                        <span className="text-[10px] md:text-xs text-gray-400">
                          {getTranslation("stage")}
                        </span>
                        <p className="font-medium text-xs md:text-sm text-gray-700 dark:text-gray-200">
                          {selectedStudent.stageName
                            ? getTranslation(selectedStudent.stageName) ||
                              selectedStudent.stageName
                            : "---"}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] md:text-xs text-gray-400">
                          {getTranslation("grade")}
                        </span>
                        <p className="font-medium text-xs md:text-sm text-gray-700 dark:text-gray-200">
                          {selectedStudent.gradeName
                            ? getTranslation(selectedStudent.gradeName) ||
                              selectedStudent.gradeName
                            : "---"}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] md:text-xs text-gray-400">
                          {getTranslation("section")}
                        </span>
                        <p className="font-medium text-xs md:text-sm text-gray-700 dark:text-gray-200">
                          {selectedStudent.sectionName || "---"}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] md:text-xs text-gray-400">
                          {getTranslation("school")}
                        </span>
                        <p className="font-medium text-xs md:text-sm text-gray-700 dark:text-gray-200 truncate">
                          {selectedStudent.schoolName || "---"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Form Validation Message */}
                {!isCertificateReady && (
                  <div
                    className={cn(
                      "flex items-center gap-2 p-2 md:p-3 rounded-lg",
                      "bg-amber-500/10 dark:bg-amber-500/20",
                      "border border-amber-500/20",
                    )}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-amber-500 flex-shrink-0 w-4 h-4 md:w-[18px] md:h-[18px]"
                    >
                      <path
                        d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 8V13"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11.9946 16H12.0036"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-xs md:text-sm text-amber-600 dark:text-amber-400">
                      {getTranslation("fill_all_fields_for_certificate") ||
                        "Please fill all fields to generate the certificate"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Certificate Preview */}
            <div
              className={cn(
                "bg-white/70 dark:bg-[#1e2330]/80",
                "backdrop-blur-xl",
                "rounded-xl md:rounded-2xl",
                "border border-gray-200/50 dark:border-gray-700/30",
                "p-4 md:p-6",
                "flex flex-col items-center justify-center",
                "overflow-hidden",
              )}
            >
              <CertificatePreview
                ref={certificateRef}
                student={selectedStudent}
                subject={selectedSubject}
                managerName={managerName}
                teacherName={teacherName}
              />

              {/* Actions */}
              <div className="mt-4 md:mt-8 w-full flex justify-center">
                <CertificateActions
                  certificateRef={certificateRef}
                  studentName={selectedStudent?.name}
                  disabled={!isCertificateReady}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatesPage;
