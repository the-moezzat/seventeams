import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartCard from "./ChartCard";
import { useThemeStore } from "@/stores/ThemeStore";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type DataPoint = {
  label: string;
  value: number;
};

type DashboardBarChartProps = {
  title: string;
  subtitle?: string;
  data: DataPoint[];
  color?: string;
  horizontal?: boolean;
  index?: number;
  isRTL?: boolean;
  showValues?: boolean;
};

const colorPresets = {
  green: { bg: "rgba(80, 215, 102, 0.8)", hover: "rgba(80, 215, 102, 1)" },
  blue: { bg: "rgba(30, 127, 238, 0.8)", hover: "rgba(30, 127, 238, 1)" },
  cyan: { bg: "rgba(6, 187, 211, 0.8)", hover: "rgba(6, 187, 211, 1)" },
  orange: { bg: "rgba(249, 133, 53, 0.8)", hover: "rgba(249, 133, 53, 1)" },
  purple: { bg: "rgba(139, 92, 246, 0.8)", hover: "rgba(139, 92, 246, 1)" },
  gradient: { bg: "gradient", hover: "gradient" },
};

// Generate gradient colors for bars
const gradientColors = [
  "rgba(80, 215, 102, 0.8)",
  "rgba(6, 187, 211, 0.8)",
  "rgba(30, 127, 238, 0.8)",
  "rgba(139, 92, 246, 0.8)",
  "rgba(249, 133, 53, 0.8)",
  "rgba(236, 72, 153, 0.8)",
  "rgba(234, 179, 8, 0.8)",
  "rgba(20, 184, 166, 0.8)",
  "rgba(244, 63, 94, 0.8)",
  "rgba(99, 102, 241, 0.8)",
];

const DashboardBarChart = ({
  title,
  subtitle,
  data,
  color = "green",
  horizontal = true,
  index = 0,
  isRTL = false,
  showValues = false,
}: DashboardBarChartProps) => {
  const { dark } = useThemeStore();
  const preset = colorPresets[color as keyof typeof colorPresets] || colorPresets.green;

  const isGradient = color === "gradient";
  const backgroundColor = isGradient
    ? gradientColors.slice(0, data.length)
    : preset.bg;

  const chartData = {
    labels: data.map((d) => 
      d.label.length > 15 ? d.label.substring(0, 15) + "..." : d.label
    ),
    datasets: [
      {
        label: title,
        data: data.map((d) => d.value),
        backgroundColor,
        borderRadius: 6,
        borderSkipped: false,
        barThickness: horizontal ? 16 : undefined,
        maxBarThickness: horizontal ? 20 : 40,
      },
    ],
  };

  const options = {
    indexAxis: horizontal ? ("y" as const) : ("x" as const),
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: dark ? "#252A33" : "#fff",
        titleColor: dark ? "#fff" : "#1f2937",
        bodyColor: dark ? "#9ca3af" : "#6b7280",
        borderColor: dark ? "#374151" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          title: (items: { dataIndex: number }[]) => {
            const idx = items[0]?.dataIndex;
            return data[idx]?.label || "";
          },
          label: (context: { raw: number }) => {
            return `${showValues ? "" : "Value: "}${context.raw}${showValues && title.includes("Grade") ? "%" : ""}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: !horizontal,
          color: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
        },
        ticks: {
          color: dark ? "#9ca3af" : "#6b7280",
          font: { size: 10 },
          display: !horizontal || showValues,
        },
      },
      y: {
        grid: {
          display: horizontal,
          color: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
        },
        ticks: {
          color: dark ? "#9ca3af" : "#6b7280",
          font: { size: 10 },
          crossAlign: "far" as const,
        },
      },
    },
  };

  // Calculate height based on number of items for horizontal charts
  const chartHeight = horizontal ? Math.max(180, data.length * 28) : 180;

  return (
    <ChartCard title={title} subtitle={subtitle} index={index} isRTL={isRTL}>
      <div style={{ height: chartHeight }}>
        <Bar data={chartData} options={options} />
      </div>
    </ChartCard>
  );
};

export default DashboardBarChart;
