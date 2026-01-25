import { motion } from "framer-motion";

// Shimmer animation component
const Shimmer = () => (
  <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
);

// Stat Card Skeleton
export const StatCardSkeleton = ({ index = 0 }: { index?: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: index * 0.05 }}
    className="relative overflow-hidden rounded-2xl p-4 h-[120px] bg-gray-200 dark:bg-gray-700/50"
  >
    <Shimmer />
    <div className="flex items-start justify-between">
      <div className="w-20 h-3 rounded bg-gray-300 dark:bg-gray-600" />
      <div className="w-10 h-10 rounded-xl bg-gray-300 dark:bg-gray-600" />
    </div>
    <div className="mt-8">
      <div className="w-16 h-6 rounded bg-gray-300 dark:bg-gray-600" />
    </div>
  </motion.div>
);

// Chart Card Skeleton
export const ChartCardSkeleton = ({ 
  index = 0, 
  height = "h-[280px]" 
}: { 
  index?: number;
  height?: string;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: index * 0.05 + 0.1 }}
    className={`
      relative overflow-hidden
      bg-white/70 dark:bg-[#1e2330]/80
      backdrop-blur-xl
      rounded-2xl
      border border-gray-200/50 dark:border-gray-700/30
      p-5
      ${height}
    `}
  >
    <Shimmer />
    {/* Header skeleton */}
    <div className="mb-4">
      <div className="w-32 h-4 rounded bg-gray-200 dark:bg-gray-700" />
      <div className="w-20 h-3 rounded bg-gray-200 dark:bg-gray-700 mt-2" />
    </div>
    
    {/* Chart area skeleton */}
    <div className="flex items-end justify-center gap-2 h-[calc(100%-80px)] pt-4">
      {[40, 60, 45, 80, 55, 70].map((h, i) => (
        <div
          key={i}
          className="w-8 rounded-t bg-gray-200 dark:bg-gray-700 transition-all"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  </motion.div>
);

// Pie Chart Skeleton
export const PieChartSkeleton = ({ index = 0 }: { index?: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: index * 0.05 + 0.1 }}
    className="
      relative overflow-hidden
      bg-white/70 dark:bg-[#1e2330]/80
      backdrop-blur-xl
      rounded-2xl
      border border-gray-200/50 dark:border-gray-700/30
      p-5
      h-[280px]
    "
  >
    <Shimmer />
    {/* Header skeleton */}
    <div className="mb-4">
      <div className="w-32 h-4 rounded bg-gray-200 dark:bg-gray-700" />
    </div>
    
    {/* Pie chart skeleton */}
    <div className="flex items-center justify-center h-[calc(100%-60px)]">
      <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 relative">
        <div className="absolute inset-4 rounded-full bg-white dark:bg-[#1e2330]" />
      </div>
    </div>
  </motion.div>
);

// Line Chart Skeleton
export const LineChartSkeleton = ({ index = 0 }: { index?: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: index * 0.05 + 0.1 }}
    className="
      relative overflow-hidden
      bg-white/70 dark:bg-[#1e2330]/80
      backdrop-blur-xl
      rounded-2xl
      border border-gray-200/50 dark:border-gray-700/30
      p-5
      h-[280px]
    "
  >
    <Shimmer />
    {/* Header skeleton */}
    <div className="mb-4">
      <div className="w-32 h-4 rounded bg-gray-200 dark:bg-gray-700" />
    </div>
    
    {/* Line chart skeleton */}
    <div className="h-[calc(100%-60px)] flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
        <path
          d="M0,80 Q50,40 100,60 T200,30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-gray-200 dark:text-gray-700"
        />
      </svg>
    </div>
  </motion.div>
);

// Full Dashboard Skeleton
export const DashboardSkeleton = () => (
  <div className="space-y-6">
    {/* Stat cards row */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <StatCardSkeleton key={i} index={i} />
      ))}
    </div>

    {/* Line charts row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <LineChartSkeleton key={i} index={i} />
      ))}
    </div>

    {/* Pie charts row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <PieChartSkeleton key={i} index={i} />
      ))}
    </div>

    {/* Bar charts row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <ChartCardSkeleton key={i} index={i} />
      ))}
    </div>
  </div>
);

export default DashboardSkeleton;
