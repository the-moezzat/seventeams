import { useQuery } from "@apollo/client";
import { motion } from "framer-motion";
import useTranslationStore from "@/stores/LanguageStore";
import { GET_STUDENT_DASHBOARD } from "@/graphql/students";
import {
  StatCard,
  DashboardLineChart,
  DashboardPieChart,
  DashboardBarChart,
  DashboardSkeleton,
  ChartCard,
} from "@/Components/Dashboard";

// Icons
const SessionsIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 010 1.954l-7.108 4.061A1.125 1.125 0 013 16.811z"
    />
  </svg>
);

const PracticalIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
    />
  </svg>
);

const TheoryIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
    />
  </svg>
);

const VRTimeIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const ExperimentsIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
    />
  </svg>
);

const StreakIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z"
    />
  </svg>
);

const CompletionIcon = () => (
  <svg
    className="w-5 h-5 text-white"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

type StudentDashboardProps = {
  studentId: string;
};

// Helper to format VR time
const formatVRTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  if (hours > 0) {
    return `${hours}h ${minutes}m ${remainingSeconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }
  return `${remainingSeconds}s`;
};

// Section Title Component
const SectionTitle = ({ title, isRTL }: { title: string; isRTL: boolean }) => (
  <div className={`flex items-center gap-3 `}>
    <div className="w-1 h-6 rounded-full bg-gradient-to-b from-primary to-emerald-400" />
    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{title}</h3>
  </div>
);

// Progress Ring Component
const ProgressRing = ({
  percentage,
  completed,
  total,
  isRTL,
  getTranslation,
}: {
  percentage: number;
  completed: number;
  total: number;
  isRTL: boolean;
  getTranslation: (key: string) => string;
}) => {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="relative">
        <svg width="160" height="160" className="transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-gray-200 dark:text-gray-700"
            strokeWidth="12"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient
              id="progressGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#3ABD4C" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-gray-800 dark:text-white">
            {percentage.toFixed(0)}%
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {getTranslation("completed")}
          </span>
        </div>
      </div>
      <div className="mt-4 text-center">
        <span className="text-sm text-gray-600 dark:text-gray-300">
          {completed} / {total} {getTranslation("experiments")}
        </span>
      </div>
    </div>
  );
};

// Insight Card Component
const InsightCard = ({
  type,
  title,
  description,
  metric,
}: {
  type: string;
  title: string;
  description: string;
  metric: number;
}) => {
  const colors = {
    strength: "from-green-500 to-emerald-400",
    weakness: "from-amber-500 to-orange-400",
    positive: "from-blue-500 to-cyan-400",
    warning: "from-red-500 to-rose-400",
  };

  const icons = {
    strength: "✓",
    weakness: "!",
    positive: "↑",
    warning: "↓",
  };

  const color = colors[type as keyof typeof colors] || colors.positive;
  const icon = icons[type as keyof typeof icons] || "•";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-white/5"
    >
      <div
        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-sm`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 dark:text-white text-sm">
          {title}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

// Learning Pattern Stat Component
const PatternStat = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) => (
  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-emerald-400/20 flex items-center justify-center text-primary">
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p className="font-semibold text-gray-800 dark:text-white">{value}</p>
    </div>
  </div>
);

// Experiment Performance Row
const ExperimentRow = ({
  experimentName,
  courseName,
  practicalGrade,
  theoreticalGrade,
  progress,
  timeSpent,
}: {
  experimentName: string;
  courseName: string;
  practicalGrade: number;
  theoreticalGrade: number;
  progress: number;
  timeSpent: number;
}) => {
  const avgGrade = (practicalGrade + theoreticalGrade) / 2;
  const gradeColor =
    avgGrade >= 70
      ? "text-green-500"
      : avgGrade >= 50
        ? "text-amber-500"
        : "text-red-500";

  return (
    <div className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-800 dark:text-white truncate">
          {experimentName}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{courseName}</p>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <div className="text-center">
          <p className="text-xs text-gray-400">P</p>
          <p className="font-semibold text-blue-500">{practicalGrade}%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-400">T</p>
          <p className="font-semibold text-purple-500">{theoreticalGrade}%</p>
        </div>
        <div className="w-16">
          <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 text-center mt-1">{progress}%</p>
        </div>
      </div>
    </div>
  );
};

const StudentDashboard = ({ studentId }: StudentDashboardProps) => {
  const { language, getTranslation } = useTranslationStore();
  const isRTL = language === "ar";

  const { data, loading, error } = useQuery(GET_STUDENT_DASHBOARD, {
    variables: { studentId },
    skip: !studentId,
  });

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data?.studentDashboard) {
    return null;
  }

  const {
    cards,
    charts,
    experimentPerformance,
    strengthsWeaknesses,
    learningPatterns,
  } = data.studentDashboard;

  // Prepare grade trend data for line chart
  const gradeTrendData =
    charts.gradeTrend?.map((item: any) => ({
      label: item.experimentName,
      value: item.avgGrade,
    })) || [];

  // Prepare weekly activity data
  const weeklyActivityData = charts.weeklyActivity || [];

  // Prepare experiment opens data for bar chart
  const experimentOpensData = charts.experimentOpens || [];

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
          title={getTranslation("total_sessions")}
          value={cards.totalSessions}
          icon={<SessionsIcon />}
          variant="students"
          index={0}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("avg_practical")}
          value={`${cards.avgPracticalGrade?.toFixed(1) || 0}%`}
          icon={<PracticalIcon />}
          variant="experiments"
          index={1}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("avg_theoretical")}
          value={`${cards.avgTheoreticalGrade?.toFixed(1) || 0}%`}
          icon={<TheoryIcon />}
          variant="progress"
          index={2}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("total_vr_time")}
          value={formatVRTime(cards.totalVRTime || 0)}
          icon={<VRTimeIcon />}
          variant="time"
          index={3}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("experiments_completed")}
          value={`${cards.completedExperiments || 0}/${cards.totalExperiments || 0}`}
          icon={<ExperimentsIcon />}
          variant="active"
          index={4}
          isRTL={isRTL}
        />
        <StatCard
          title={getTranslation("current_streak")}
          value={`${cards.currentStreak || 0} ${getTranslation("days")}`}
          icon={<StreakIcon />}
          variant="certificates"
          index={5}
          isRTL={isRTL}
        />
      </div>

      {/* Charts Row 1 - Progress Ring + Grade Trend */}
      {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ChartCard
          title={getTranslation("completion_progress")}
          subtitle={getTranslation("experiment_completion_status")}
          index={0}
          isRTL={isRTL}
        >
          <ProgressRing
            percentage={charts.progressRing?.completionPercentage || 0}
            completed={charts.progressRing?.completed || 0}
            total={charts.progressRing?.total || 0}
            isRTL={isRTL}
            getTranslation={getTranslation}
          />
        </ChartCard>

        <div className="lg:col-span-2">
          <DashboardLineChart
            title={getTranslation("grade_trend")}
            data={gradeTrendData}
            color="blue"
            index={1}
            isRTL={isRTL}
          />

        </div>
      </div> */}

      {/* Charts Row 2 - Weekly Activity + Time vs Grade */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DashboardBarChart
          title={getTranslation("weekly_activity")}
          data={weeklyActivityData}
          color="gradient"
          horizontal={false}
          index={2}
          isRTL={isRTL}
        />

        <ChartCard
          title={getTranslation("time_vs_grade")}
          subtitle={getTranslation("correlation_analysis")}
          index={3}
          isRTL={isRTL}
        >
          <div className="space-y-2 max-h-[250px] overflow-y-auto custom-scrollbar">
            {charts.timeVsGradeScatter?.map((item: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-white/5"
              >
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate flex-1">
                  {getTranslation(item.experimentName)}
                </span>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-gray-500">
                    {formatVRTime(item.timeSpent)}
                  </span>
                  <span
                    className={`font-semibold ${item.avgGrade >= 70 ? "text-green-500" : item.avgGrade >= 50 ? "text-amber-500" : "text-red-500"}`}
                  >
                    {item.avgGrade}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Experiment Opens Bar Chart */}
      {experimentOpensData.length > 0 && (
        <div className="grid grid-cols-1 gap-4">
          <DashboardBarChart
            title={getTranslation("experiment_opens")}
            data={experimentOpensData}
            color="blue"
            horizontal={true}
            index={4}
            isRTL={isRTL}
            showValues={true}
          />
        </div>
      )}

      {/* Experiment Performance Section */}
      {experimentPerformance && experimentPerformance.length > 0 && (
        <div className="space-y-4">
          <SectionTitle
            title={getTranslation("experiment_performance")}
            isRTL={isRTL}
          />
          <ChartCard title="" index={4} isRTL={isRTL}>
            <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar">
              {experimentPerformance.map((exp: any, idx: number) => (
                <ExperimentRow
                  key={idx}
                  experimentName={getTranslation(exp.experimentName)}
                  courseName={getTranslation(exp.courseName)}
                  practicalGrade={exp.practicalGrade}
                  theoreticalGrade={exp.theoreticalGrade}
                  progress={exp.progress.toFixed(0)}
                  timeSpent={exp.timeSpent}
                />
              ))}
            </div>
          </ChartCard>
        </div>
      )}

      {/* Strengths & Weaknesses + Learning Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Insights */}
        {strengthsWeaknesses?.insights &&
          strengthsWeaknesses.insights.length > 0 && (
            <div className="space-y-4">
              <SectionTitle title={getTranslation("insights")} isRTL={isRTL} />
              <ChartCard title="" index={5} isRTL={isRTL}>
                <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                  {strengthsWeaknesses.insights.map(
                    (insight: any, idx: number) => (
                      <InsightCard
                        key={idx}
                        type={insight.type}
                        title={insight.title}
                        description={insight.description}
                        metric={insight.metric}
                      />
                    ),
                  )}
                </div>
              </ChartCard>
            </div>
          )}

        {/* Learning Patterns */}
        {learningPatterns && (
          <div className="space-y-4">
            <SectionTitle
              title={getTranslation("learning_patterns")}
              isRTL={isRTL}
            />
            <ChartCard title="" index={6} isRTL={isRTL}>
              <div className="grid grid-cols-2 gap-3">
                <PatternStat
                  label={getTranslation("preferred_time")}
                  value={
                    getTranslation(learningPatterns.preferredTimeOfDay) || "-"
                  }
                  icon={<VRTimeIcon />}
                />
                <PatternStat
                  label={getTranslation("avg_session_duration")}
                  value={formatVRTime(learningPatterns.avgSessionDuration || 0)}
                  icon={<SessionsIcon />}
                />
                <PatternStat
                  label={getTranslation("stronger_in")}
                  value={
                    getTranslation(
                      learningPatterns.practicalVsTheoretical?.stronger,
                    ) || "-"
                  }
                  icon={<PracticalIcon />}
                />
                <PatternStat
                  label={getTranslation("consistency_score")}
                  value={`${learningPatterns.consistencyScore?.toFixed(0) || 0}%`}
                  icon={<CompletionIcon />}
                />
                <PatternStat
                  label={getTranslation("improvement_rate")}
                  value={`${learningPatterns.improvementRate >= 0 ? "+" : ""}${learningPatterns.improvementRate?.toFixed(1) || 0}%`}
                  icon={<StreakIcon />}
                />
                <PatternStat
                  label={getTranslation("best_streak")}
                  value={`${cards.bestStreak || 0} ${getTranslation("days")}`}
                  icon={<StreakIcon />}
                />
              </div>
            </ChartCard>
          </div>
        )}
      </div>

      {/* Radar Chart for Subject Performance */}
      {/* {strengthsWeaknesses?.radarChart && strengthsWeaknesses.radarChart.length > 0 && (
        <div className="space-y-4">
          <SectionTitle title={getTranslation("subject_performance")} isRTL={isRTL} />
          <DashboardPieChart
            title={getTranslation("performance_by_subject")}
            data={strengthsWeaknesses.radarChart.map((item: any) => ({
              label: item.subject,
              value: item.score,
              percentage: item.score,
            }))}
            index={7}
            isRTL={isRTL}
          />
        </div>
      )} */}
    </motion.div>
  );
};

export default StudentDashboard;
