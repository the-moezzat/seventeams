import React from "react";

type ModernGridProps = {
  children: React.ReactNode;
  className?: string;
  cols?: {
    default?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    "2xl"?: number;
  };
  gap?: "sm" | "md" | "lg" | "xl";
};

/**
 * ModernGrid - A responsive grid component with consistent spacing
 * Automatically adjusts columns based on screen size
 */
const ModernGrid = ({
  children,
  className = "",
  cols = { default: 1, sm: 2, md: 2, lg: 3, xl: 4, "2xl": 4 },
  gap = "md",
}: ModernGridProps) => {
  const gapClasses = {
    sm: "gap-3",
    md: "gap-4",
    lg: "gap-6",
    xl: "gap-8",
  };

  const getColClasses = () => {
    const colClasses: string[] = [];

    if (cols.default) colClasses.push(`grid-cols-${cols.default}`);
    if (cols.sm) colClasses.push(`sm:grid-cols-${cols.sm}`);
    if (cols.md) colClasses.push(`md:grid-cols-${cols.md}`);
    if (cols.lg) colClasses.push(`lg:grid-cols-${cols.lg}`);
    if (cols.xl) colClasses.push(`xl:grid-cols-${cols.xl}`);
    if (cols["2xl"]) colClasses.push(`2xl:grid-cols-${cols["2xl"]}`);

    return colClasses.join(" ");
  };

  return (
    <div
      className={`
        grid w-full
        ${getColClasses()}
        ${gapClasses[gap]}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default ModernGrid;

