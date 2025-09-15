import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { FiInfo, FiDownload } from 'react-icons/fi';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function DetectionChart({ timeRange }) {
  const [selectedDataPoint, setSelectedDataPoint] = useState(null);
  const chartRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  // Handle SSR/hydration
  useEffect(() => setIsMounted(true), []);

  // Mock data generator
  const getChartData = () => {
    switch (timeRange) {
      case '24h':
        return {
          labels: ['12 AM', '4 AM', '8 AM', '12 PM', '4 PM', '8 PM', '12 AM'],
          diseaseDetections: [2, 1, 5, 8, 12, 6, 3],
          sprayOperations: [1, 0, 3, 5, 8, 4, 2],
        };
      case '7d':
        return {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          diseaseDetections: [12, 15, 8, 22, 18, 10, 6],
          sprayOperations: [8, 10, 5, 15, 12, 7, 4],
        };
      case '30d':
        return {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          diseaseDetections: [45, 52, 38, 61],
          sprayOperations: [28, 32, 24, 38],
        };
      default:
        return {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          diseaseDetections: [120, 145, 98, 167, 189, 156],
          sprayOperations: [75, 89, 62, 102, 115, 89],
        };
    }
  };

  const data = useMemo(() => getChartData(), [timeRange]);

  // Stats
  const totalDetections = data.diseaseDetections.reduce((sum, val) => sum + val, 0);
  const totalSprays = data.sprayOperations.reduce((sum, val) => sum + val, 0);
  const detectionRate = totalDetections > 0 ? Math.round((totalSprays / totalDetections) * 100) : 0;

  // Chart data
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Disease Detections',
        data: data.diseaseDetections,
        borderColor: 'rgb(239,68,68)',
        backgroundColor: 'rgba(239,68,68,0.15)',
        tension: 0.3,
        fill: 'start',
        pointBackgroundColor: 'rgb(239,68,68)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(239,68,68)',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Spray Operations',
        data: data.sprayOperations,
        borderColor: 'rgb(16,185,129)',
        backgroundColor: 'rgba(16,185,129,0.15)',
        tension: 0.3,
        fill: 'start',
        pointBackgroundColor: 'rgb(16,185,129)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(16,185,129)',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: { size: 14 },
          color: '#1F2937', // dark mode override handled below
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        titleColor: '#1F2937',
        bodyColor: '#4B5563',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.raw}`;
          },
        },
      },
    },
    interaction: { intersect: false, mode: 'index' },
    animation: { duration: 800, easing: 'easeOutQuart' },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: { font: { size: 12 }, color: '#4B5563' },
        title: { display: true, text: 'Number of Events', font: { size: 13 }, color: '#6B7280' },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 12 }, color: '#4B5563' },
      },
    },
    onHover: (event, chartElement) => {
      if (chartElement.length > 0) setSelectedDataPoint(chartElement[0].index);
      else setSelectedDataPoint(null);
    },
  };

  // Download chart
  const downloadChart = () => {
    const link = document.createElement('a');
    link.href = chartRef.current.toBase64Image();
    link.download = 'detection_chart.png';
    link.click();
  };

  if (!isMounted)
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-b-2 border-blue-500 rounded-full"></div>
      </div>
    );

  return (
    <div className="bg-white dark:bg-gray-900 shadow-lg rounded-xl p-5 h-full flex flex-col border border-gray-200 dark:border-gray-700 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Detection & Spray Analysis
        </h2>
        <button
          onClick={downloadChart}
          className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg border bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition"
        >
          <FiDownload className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 hover:shadow">
          <p className="text-sm font-medium text-red-700 dark:text-red-300">Detections</p>
          <p className="text-xl font-bold text-red-900 dark:text-red-100">{totalDetections}</p>
        </div>
        <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/40 hover:shadow">
          <p className="text-sm font-medium text-green-700 dark:text-green-300">Sprays</p>
          <p className="text-xl font-bold text-green-900 dark:text-green-100">{totalSprays}</p>
        </div>
        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40 hover:shadow">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Response Rate</p>
          <p className="text-xl font-bold text-blue-900 dark:text-blue-100">{detectionRate}%</p>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-[250px] md:min-h-[320px]">
        <Line ref={chartRef} data={chartData} options={chartOptions} />
      </div>

      {/* Chart guide */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 text-xs">
        <div className="flex items-start gap-2">
          <FiInfo className="w-4 h-4 text-blue-500 mt-0.5" />
          <p className="text-gray-600 dark:text-gray-400">
            The <span className="text-red-500 font-medium">red line</span> shows detections,
            while the <span className="text-green-500 font-medium">green line</span> shows spray operations.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DetectionChart;
