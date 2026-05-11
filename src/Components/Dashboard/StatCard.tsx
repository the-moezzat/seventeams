import { ReactNode } from "react";
import { motion } from "framer-motion";

export type StatCardVariant = 
  | "students" 
  | "active" 
  | "experiments" 
  | "progress" 
  | "time" 
  | "certificates";

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  variant: StatCardVariant;
  index?: number;
  isRTL?: boolean;
};

const gradients: Record<StatCardVariant, string> = {
  students: "linear-gradient(135deg, #3ABD4C 0%, rgba(58, 189, 76, 0.7) 100%)",
  active: "linear-gradient(135deg, #35DAF1 0%, #06BBD3 100%)",
  experiments: "linear-gradient(135deg, #60A8F3 0%, #1E7FEE 100%)",
  progress: "linear-gradient(135deg, #A855F7 0%, #8B5CF6 100%)",
  time: "linear-gradient(135deg, #FDA970 0%, #F98535 100%)",
  certificates: "linear-gradient(135deg, #50D766 0%, #10B981 100%)",
};

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  variant,
  index = 0,
  isRTL = false,
}: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="relative overflow-hidden rounded-2xl p-4 text-white shadow-lg cursor-default"
      style={{
        background: gradients[variant],
        direction: isRTL ? "rtl" : "ltr",
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="80" cy="20" r="40" fill="white" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-16 h-16 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="20" cy="80" r="30" fill="white" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        <div className={`flex items-start justify-between ${isRTL ? "flex-row-reverse" : ""}`}>
          <span className="text-xs font-medium opacity-90 max-w-[70%] leading-tight">
            {title}
          </span>
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
        </div>

        <div className="mt-auto pt-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 + 0.2 }}
            className="text-2xl font-bold block"
          >
            {value}
          </motion.span>
          {subtitle && (
            <span className="text-xs opacity-75 mt-0.5 block">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
