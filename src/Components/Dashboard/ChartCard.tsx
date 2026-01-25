import { ReactNode } from "react";
import { motion } from "framer-motion";

type ChartCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  index?: number;
  isRTL?: boolean;
  className?: string;
};

const ChartCard = ({
  title,
  subtitle,
  children,
  index = 0,
  isRTL = false,
  className = "",
}: ChartCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05 + 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`
        relative overflow-hidden
        bg-white/70 dark:bg-[#1e2330]/80
        backdrop-blur-xl
        rounded-2xl
        border border-gray-200/50 dark:border-gray-700/30
        shadow-lg shadow-black/5 dark:shadow-black/20
        p-5
        ${className}
      `}
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      {/* Gradient accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-emerald-400 to-primary opacity-60" />

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-sm font-bold text-gray-800 dark:text-white">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      {/* Chart container */}
      <div className="relative">
        {children}
      </div>
    </motion.div>
  );
};

export default ChartCard;
