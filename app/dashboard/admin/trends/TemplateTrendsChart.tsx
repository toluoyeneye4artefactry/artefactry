"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function TemplateTrendsChart() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/trends");
      const json = await res.json();
      setData(json);
    }
    load();
  }, []);

  if (data.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm text-sm text-gray-500">
        No trend data yet.
      </div>
    );
  }

  const labels = data.map((d) => d.date);
  const views = data.map((d) => d.views);
  const downloads = data.map((d) => d.downloads);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Views",
        data: views,
        borderColor: "#6366f1",
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        tension: 0.3,
      },
      {
        label: "Downloads",
        data: downloads,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { font: { size: 11 } },
      },
    },
    scales: {
      x: {
        ticks: { font: { size: 10 } },
      },
      y: {
        ticks: { font: { size: 10 } },
      },
    },
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-800 mb-3">
        Views & downloads over time
      </h2>
      <Line data={chartData} options={options} />
    </div>
  );
}
