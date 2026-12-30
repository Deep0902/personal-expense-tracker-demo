// In its own file so that Chart.js, the largest dependency, loads separately
import { memo, useMemo } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { toSentenceCase } from "../../utils/textUtils";
ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = [
  "#FF6384", // Red
  "#36A2EB", // Blue
  "#FFCE56", // Yellow
  "#FF9F40", // Orange
  "#4BC0C0", // Teal
  "#9966FF", // Purple
  "#FF665C", // Coral
  "#4B9CE2", // Light Blue
  "#F7C6C7", // Light Pink
];

const createOptions = (position: "right" | "bottom", fontSize: number) => ({
  responsive: true,
  plugins: {
    legend: {
      position,
      labels: {
        font: {
          size: fontSize,
          family: "Poppins",
        },
      },
    },
    tooltip: {
      callbacks: {
        label: (tooltipItem: any) => {
          const dataset = tooltipItem.dataset;
          const currentValue = dataset.data[tooltipItem.dataIndex];
          const total = dataset.data.reduce(
            (acc: any, value: any) => acc + value,
            0
          );
          const percentage = ((currentValue / total) * 100).toFixed(2);
          return ` ₹ ${currentValue.toLocaleString()} (${percentage}%)`;
        },
      },
    },
  },
});

// Created once: a new options object would make Chart.js update on every render
const OPTIONS = {
  web: createOptions("right", 20),
  mobile: createOptions("bottom", 16),
};

interface ExpenseChartProps {
  categoryTotals: Record<string, number>;
  view: "web" | "mobile";
}

function ExpenseChart({ categoryTotals, view }: ExpenseChartProps) {
  const data = useMemo(
    () => ({
      labels: Object.keys(categoryTotals).map(toSentenceCase), // Category names
      datasets: [
        {
          data: Object.values(categoryTotals), // Amounts spent in each category
          backgroundColor: COLORS,
          hoverBackgroundColor: COLORS,
          borderWidth: 5,
          borderColor: "#eaf9f6",
          borderRadius: 10,
        },
      ],
    }),
    [categoryTotals]
  );

  return <Doughnut data={data} options={OPTIONS[view]} />;
}

const MemoizedExpenseChart = memo(ExpenseChart);

export default MemoizedExpenseChart;
