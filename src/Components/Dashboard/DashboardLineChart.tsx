import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import ChartCard from "./ChartCard";
import { useThemeStore } from "@/stores/ThemeStore";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

type DataPoint = {
  label: string;
  value: number;
};

type DashboardLineChartProps = {
  title: string;
  subtitle?: string;
  data: DataPoint[];
  color?: string;
  fillColor?: string;
  index?: number;
  isRTL?: boolean;
};

const colorPresets = {
  green: { border: "#50D766", fill: "rgba(80, 215, 102, 0.2)" },
  blue: { border: "#1E7FEE", fill: "rgba(30, 127, 238, 0.2)" },
  cyan: { border: "#06BBD3", fill: "rgba(6, 187, 211, 0.2)" },
  orange: { border: "#F98535", fill: "rgba(249, 133, 53, 0.2)" },
  purple: { border: "#8B5CF6", fill: "rgba(139, 92, 246, 0.2)" },
};

const DashboardLineChart = ({
  title,
  subtitle,
  data,
  color = "green",
  index = 0,
  isRTL = false,
}: DashboardLineChartProps) => {
  const { dark } = useThemeStore();
  const preset = colorPresets[color as keyof typeof colorPresets] || colorPresets.green;

  const chartData = {
    labels: data.map((d) => d.label),
    datasets: [
      {
        label: title,
        data: data.map((d) => d.value),
        fill: true,
        backgroundColor: preset.fill,
        borderColor: preset.border,
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: preset.border,
        pointBorderColor: dark ? "#1e2330" : "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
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
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
        },
        ticks: {
          color: dark ? "#9ca3af" : "#6b7280",
          font: { size: 10 },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: dark ? "#9ca3af" : "#6b7280",
          font: { size: 10 },
          maxRotation: 0,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: "index" as const,
    },
  };

  return (
    <ChartCard title={title} subtitle={subtitle} index={index} isRTL={isRTL}>
      <div className="h-[180px]">
        <Line data={chartData} options={options} />
      </div>
    </ChartCard>
  );
};

export default DashboardLineChart;
