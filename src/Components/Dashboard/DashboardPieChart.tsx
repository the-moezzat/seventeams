import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import ChartCard from "./ChartCard";
import { useThemeStore } from "@/stores/ThemeStore";

ChartJS.register(ArcElement, Tooltip, Legend);

type DataPoint = {
  label: string;
  value: number;
  percentage?: number;
};

type DashboardPieChartProps = {
  title: string;
  subtitle?: string;
  data: DataPoint[];
  index?: number;
  isRTL?: boolean;
};

// Modern color palette
const chartColors = [
  "#50D766", // Primary green
  "#1E7FEE", // Blue
  "#06BBD3", // Cyan
  "#F98535", // Orange
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#EAB308", // Yellow
  "#14B8A6", // Teal
  "#F43F5E", // Rose
  "#6366F1", // Indigo
];

const DashboardPieChart = ({
  title,
  subtitle,
  data,
  index = 0,
  isRTL = false,
}: DashboardPieChartProps) => {
  const { dark } = useThemeStore();

  const chartData = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        data: data.map((d) => d.value),
        backgroundColor: chartColors.slice(0, data.length),
        borderColor: dark ? "#1e2330" : "#fff",
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "60%",
    plugins: {
      legend: {
        display: true,
        position: "right" as const,
        labels: {
          color: dark ? "#9ca3af" : "#6b7280",
          font: { size: 10 },
          padding: 8,
          usePointStyle: true,
          pointStyle: "circle",
          boxWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: dark ? "#252A33" : "#fff",
        titleColor: dark ? "#fff" : "#1f2937",
        bodyColor: dark ? "#9ca3af" : "#6b7280",
        borderColor: dark ? "#374151" : "#e5e7eb",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => {
            const raw = context.raw as number;
            const datasetData = context.dataset.data as number[];
            const total = datasetData.reduce((a, b) => a + b, 0);
            const percentage = Math.round((raw / total) * 100);
            return `${context.label}: ${raw} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <ChartCard title={title} subtitle={subtitle} index={index} isRTL={isRTL}>
      <div className="h-[180px]">
        <Doughnut data={chartData} options={options} />
      </div>
    </ChartCard>
  );
};

export default DashboardPieChart;
