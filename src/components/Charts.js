import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const COLORS = {
  blue: "#3b82f6",
  green: "#10b981",
  red: "#ef4444",
  amber: "#f59e0b",
  purple: "#8b5cf6",
  gray: "#9ca3af",
};

export function BarChart({ labels, data, color = COLORS.blue, height = 80 }) {
  const chartData = {
    labels,
    datasets: [{
      data,
      backgroundColor: color,
      borderRadius: 3,
      barPercentage: 0.7,
    }],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };
  return (
    <div style={{ height }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}

export function LineChart({ labels, data, color = COLORS.blue, height = 80, showAxis = false, fill = true }) {
  const chartData = {
    labels,
    datasets: [{
      data,
      borderColor: color,
      backgroundColor: fill ? color + "20" : "transparent",
      fill: fill,
      tension: 0.3,
      pointRadius: 0,
      borderWidth: 2,
    }],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: showAxis },
      y: { display: showAxis },
    },
  };
  return (
    <div style={{ height }}>
      <Line data={chartData} options={options} />
    </div>
  );
}

export { COLORS };
