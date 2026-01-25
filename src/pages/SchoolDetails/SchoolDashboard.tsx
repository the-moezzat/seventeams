import { useQuery } from "@apollo/client";
import { motion } from "framer-motion";
import useTranslationStore from "@/stores/LanguageStore";
import { GET_SCHOOL_DASHBOARD } from "@/graphql/School";
import {
  StatCard,
  DashboardLineChart,
  DashboardPieChart,
  DashboardBarChart,
  DashboardSkeleton,
  ChartCard,
} from "@/Components/Dashboard";

// Icons for stat cards
const UsersIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
  </svg>
);

const ActiveIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

const ExperimentsIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
  </svg>
);

const ProgressIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CertificateIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
  </svg>
);

const PracticalIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
  </svg>
);

const TheoreticalIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

const VRIcon = () => (
  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 010 1.954l-7.108 4.061A1.125 1.125 0 013 16.811z" />
  </svg>
);

type SchoolDashboardProps = {
  schoolId: string;
};

// Helper to format training time (seconds to hours/minutes)
const formatTrainingTime = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  } else {
    return `${minutes}m`;
  }
};

// Helper to format VR time per student
const formatVRTimePerStudent = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}m`;
};

// Section Title Component
const SectionTitle = ({ title, isRTL }: { title: string; isRTL: boolean }) => (
  <div className={`flex items-center gap-3 `}>
    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-primary to-emerald-400" />
    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{title}</h3>
  </div>
);

// Segmentation Card Component
const SegmentationCard = ({
  title,
  count,
  percentage,
  avgVRUsage,
  improvementRate,
  variant,
  isRTL,
  getTranslation,
}: {
  title: string;
  count: number;
  percentage: number;
  avgVRUsage: number;
  improvementRate: number;
  variant: "success" | "warning" | "danger";
  isRTL: boolean;
  getTranslation: (key: string) => string;
}) => {
  const colors = {
    success: "from-emerald-500 to-green-400",
    warning: "from-amber-500 to-yellow-400",
    danger: "from-red-500 to-rose-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
        relative overflow-hidden rounded-2xl p-5
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        border border-gray-200/50 dark:border-gray-700/30
      `}
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${colors[variant]}`} />

      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-gray-800 dark:text-white">{title}</h4>
        <span className={`
          px-3 py-1 rounded-full text-xs font-bold text-white
          bg-gradient-to-r ${colors[variant]}
        `}>
          {percentage}%
        </span>
      </div>

      <div className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
        {count} <span className="text-sm font-normal text-gray-500">{getTranslation("students")}</span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500 dark:text-gray-400">{getTranslation("avg_vr_usage")}</p>
          <p className="font-semibold text-gray-800 dark:text-white">{formatVRTimePerStudent(avgVRUsage)}</p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">{getTranslation("improvement_rate")}</p>
          <p className={`font-semibold ${improvementRate >= 0 ? "text-green-500" : "text-red-500"}`}>
            {improvementRate >= 0 ? "+" : ""}{improvementRate.toFixed(1)}%
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// Engagement Stat Component
const EngagementStat = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) => (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/5">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center text-white">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-xl font-bold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

// Difficulty Index Row Component
const DifficultyRow = ({
  experimentName,
  avgGrade,
  avgTimeSpent,
  difficultyScore,
  attemptCount,
}: {
  experimentName: string;
  avgGrade: number;
  avgTimeSpent: number;
  difficultyScore: number;
  attemptCount: number;
}) => {
  const getDifficultyColor = (score: number) => {
    if (score >= 5) return "bg-red-500";
    if (score >= 3) return "bg-amber-500";
    return "bg-green-500";
  };

  return (
    <div className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
      <div className={`w-2 h-10 rounded-full ${getDifficultyColor(difficultyScore)}`} />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-800 dark:text-white truncate">{experimentName}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {Math.floor(avgTimeSpent / 60)}m avg
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {attemptCount} attempts
        </p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-800 dark:text-white">{avgGrade.toFixed(1)}%</p>
        <p className="text-xs text-gray-500">Score: {difficultyScore.toFixed(1)}</p>
      </div>
    </div>
  );
};

const SchoolDashboard = ({ schoolId }: SchoolDashboardProps) => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const { data, loading, error } = useQuery(GET_SCHOOL_DASHBOARD, {
    variables: { schoolId },
    skip: !schoolId,
  });

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data?.schoolDashboard) {
    return null;
  }

  const { cards, lineCharts, pieCharts, barCharts, segmentation, engagement, difficultyIndex } = data.schoolDashboard;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Main Stat Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard
          title={getTranslation("dashboard_total_students")}
          value={cards.totalStudents}
          icon={<UsersIcon />}
          variant="students"
          index={0}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("dashboard_active_students")}
          value={cards.activeStudents}
          icon={<ActiveIcon />}
          variant="active"
          index={1}
          isRTL={isRTL}
        />
        {/* <StatCard
          title={getTranslation("dashboard_total_experiments")}
          value={cards.totalExperiments}
          icon={<ExperimentsIcon />}
          variant="experiments"
          index={2}
          isRTL={isRTL}
        /> */}


        <StatCard
          title={getTranslation("dashboard_avg_progress")}
          value={`${cards.avgProgress.toFixed(1)}%`}
          icon={<ProgressIcon />}
          variant="progress"
          index={2}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("dashboard_training_time")}
          value={formatTrainingTime(cards.totalTrainingTime)}
          icon={<ClockIcon />}
          variant="time"
          index={3}
          isRTL={isRTL}
        />
        {/* <StatCard
          title={getTranslation("dashboard_certificates")}
          value={cards.certificatesIssued}
          icon={<CertificateIcon />}
          variant="certificates"
          index={5}
          isRTL={isRTL}
        /> */}
        <StatCard
          title={getTranslation("dashboard_avg_practical_grade")}
          value={`${cards.avgPracticalGrade.toFixed(1)}%`}
          icon={<PracticalIcon />}
          variant="experiments"
          index={4}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("dashboard_avg_theoretical_grade")}
          value={`${cards.avgTheoreticalGrade.toFixed(1)}%`}
          icon={<TheoreticalIcon />}
          variant="certificates"
          index={5}
          isRTL={isRTL}
        />
      </div>

      {/* Secondary Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
        {/* <StatCard
          title={getTranslation("dashboard_avg_practical_grade")}
          value={`${cards.avgPracticalGrade.toFixed(1)}%`}
          icon={<PracticalIcon />}
          variant="experiments"
          index={6}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("dashboard_avg_theoretical_grade")}
          value={`${cards.avgTheoreticalGrade.toFixed(1)}%`}
          icon={<TheoreticalIcon />}
          variant="progress"
          index={7}
          isRTL={isRTL}
        /> */}
        <StatCard
          title={getTranslation("dashboard_avg_vr_time")}
          value={formatVRTimePerStudent(cards.avgVRTimePerStudent)}
          icon={<VRIcon />}
          variant="active"
          index={8}
          isRTL={isRTL}
        />
      </div>

      {/* Line Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* <DashboardLineChart
          title={getTranslation("chart_students_over_time")}
          data={lineCharts.studentsOverTime}
          color="green"
          index={0}
          isRTL={isRTL}
        /> */}
        <DashboardLineChart
          title={getTranslation("chart_experiments_over_time")}
          data={lineCharts.experimentsOverTime}
          color="blue"
          index={1}
          isRTL={isRTL}
        />
        <DashboardLineChart
          title={getTranslation("chart_training_time_over_time")}
          data={lineCharts.trainingTimeOverTime}
          color="orange"
          index={2}
          isRTL={isRTL}
        />
        <DashboardLineChart
          title={getTranslation("chart_weekly_usage")}
          data={lineCharts.weeklyUsage}
          color="purple"
          index={3}
          isRTL={isRTL}
        />
      </div>

      {/* Pie Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <DashboardPieChart
          title={getTranslation("chart_students_by_grade")}
          data={pieCharts.studentsByGrade}
          index={0}
          isRTL={isRTL}
        />
        <DashboardPieChart
          title={getTranslation("chart_students_by_section")}
          data={pieCharts.studentsBySection}
          index={1}
          isRTL={isRTL}
        />
        {/* <DashboardPieChart
          title={getTranslation("chart_experiment_completion")}
          data={pieCharts.experimentCompletion}
          index={2}
          isRTL={isRTL}
        /> */}
        <DashboardPieChart
          title={getTranslation("chart_student_performance")}
          data={pieCharts.studentPerformance}
          index={3}
          isRTL={isRTL}
        />
      </div>

      {/* Bar Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
        {/* <DashboardBarChart
          title={getTranslation("chart_experiments_by_chapter")}
          data={barCharts.experimentsByChapter}
          color="gradient"
          horizontal={true}
          index={0}
          isRTL={isRTL}
        />
        <DashboardBarChart
          title={getTranslation("chart_avg_grades_by_experiment")}
          data={barCharts.avgGradesByExperiment}
          color="blue"
          horizontal={true}
          index={1}
          isRTL={isRTL}
          showValues={true}
        /> */}
        <DashboardBarChart
          title={getTranslation("chart_top_students_by_progress")}
          data={barCharts.topStudentsByProgress}
          color="blue"
          horizontal={false}
          index={2}
          isRTL={isRTL}
          showValues={true}
        />
      </div>

      {/* Student Segmentation Section */}
      <div className="space-y-4">
        <SectionTitle title={getTranslation("student_segmentation")} isRTL={isRTL} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SegmentationCard
            title={getTranslation("high_performers")}
            count={segmentation.highPerformers.count}
            percentage={segmentation.highPerformers.percentage}
            avgVRUsage={segmentation.highPerformers.avgVRUsage}
            improvementRate={segmentation.highPerformers.improvementRate}
            variant="success"
            isRTL={isRTL}
            getTranslation={getTranslation}
          />
          <SegmentationCard
            title={getTranslation("average_performers")}
            count={segmentation.average.count}
            percentage={segmentation.average.percentage}
            avgVRUsage={segmentation.average.avgVRUsage}
            improvementRate={segmentation.average.improvementRate}
            variant="warning"
            isRTL={isRTL}
            getTranslation={getTranslation}
          />
          <SegmentationCard
            title={getTranslation("at_risk_students")}
            count={segmentation.atRisk.count}
            percentage={segmentation.atRisk.percentage}
            avgVRUsage={segmentation.atRisk.avgVRUsage}
            improvementRate={segmentation.atRisk.improvementRate}
            variant="danger"
            isRTL={isRTL}
            getTranslation={getTranslation}
          />
        </div>
      </div>

      {/* Engagement Section */}
      <div className="space-y-4">
        <SectionTitle title={getTranslation("engagement_metrics")} isRTL={isRTL} />
        <ChartCard title="" index={0} isRTL={isRTL}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <EngagementStat
              label={getTranslation("vr_sessions_per_student")}
              value={engagement.vrSessionsPerStudent.toFixed(2)}
              icon={<VRIcon />}
            />
            <EngagementStat
              label={getTranslation("weekly_active_students")}
              value={engagement.weeklyActiveStudents}
              icon={<ActiveIcon />}
            />
            <EngagementStat
              label={getTranslation("total_sessions")}
              value={engagement.totalSessions}
              icon={<ExperimentsIcon />}
            />
            <EngagementStat
              label={getTranslation("peak_usage_hours")}
              value={engagement.peakUsageHours.length > 0
                ? engagement.peakUsageHours[0].label
                : "-"}
              icon={<ClockIcon />}
            />
          </div>
        </ChartCard>
      </div>

      {/* Difficulty Index Section */}
      {difficultyIndex && difficultyIndex.length > 0 && (
        <div className="space-y-4">
          <SectionTitle title={getTranslation("difficulty_index")} isRTL={isRTL} />
          <ChartCard
            title={getTranslation("experiment_difficulty_ranking")}
            subtitle={getTranslation("difficulty_index_description")}
            index={0}
            isRTL={isRTL}
          >
            <div className="space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar">
              {difficultyIndex.slice(0, 10).map((item: {
                experimentId: string;
                experimentName: string;
                avgGrade: number;
                avgTimeSpent: number;
                difficultyScore: number;
                attemptCount: number;
              }) => (
                <DifficultyRow
                  key={item.experimentId}
                  experimentName={item.experimentName}
                  avgGrade={item.avgGrade}
                  avgTimeSpent={item.avgTimeSpent}
                  difficultyScore={item.difficultyScore}
                  attemptCount={item.attemptCount}
                />
              ))}
            </div>
          </ChartCard>
        </div>
      )}
    </motion.div>
  );
};

export default SchoolDashboard;
