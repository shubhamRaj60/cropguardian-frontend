import React, { useState, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { FiCalendar, FiInfo, FiDownload, FiRefreshCw } from 'react-icons/fi';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function UsageChart({ timeRange }) {
  const [isLoading, setIsLoading] = useState(false);

  // Simulate data loading
  const simulateDataLoad = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  // Mock data based on time range
  const getData = () => {
    switch (timeRange) {
      case '24h':
        return {
          labels: ['Fungicide A', 'Insecticide B', 'Herbicide C', 'Fertilizer D'],
          usage: [2.5, 1.8, 0.5, 1.2],
          cost: [75, 54, 20, 36],
          target: [2.0, 1.5, 0.8, 1.0],
          trend: [0.3, -0.2, 0.1, 0.4]
        }
      case '7d':
        return {
          labels: ['Fungicide A', 'Insecticide B', 'Herbicide C', 'Fertilizer D'],
          usage: [12.5, 8.2, 3.1, 5.7],
          cost: [375, 246, 124, 171],
          target: [11.0, 7.5, 3.5, 5.0],
          trend: [1.2, 0.5, -0.3, 0.8]
        }
      case '30d':
        return {
          labels: ['Fungicide A', 'Insecticide B', 'Herbicide C', 'Fertilizer D'],
          usage: [45.2, 28.7, 12.3, 22.5],
          cost: [1356, 861, 492, 675],
          target: [42.0, 25.0, 14.0, 20.0],
          trend: [2.5, 3.2, -1.5, 2.0]
        }
      default:
        return {
          labels: ['Fungicide A', 'Insecticide B', 'Herbicide C', 'Fertilizer D'],
          usage: [120.5, 75.2, 32.8, 68.4],
          cost: [3615, 2256, 1312, 2052],
          target: [115.0, 70.0, 38.0, 60.0],
          trend: [8.5, 4.2, -2.8, 6.5]
        }
    }
  }

  const data = useMemo(() => getData(), [timeRange]);

  // Calculate percentage of target
  const targetPercentage = data.usage.map((value, index) =>
    Math.round((value / data.target[index]) * 100)
  );

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Actual Usage (L)',
        data: data.usage,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(139, 92, 246)',
        ],
        borderWidth: 1,
        barPercentage: 0.6,
      },
      {
        label: 'Target (L)',
        data: data.target,
        backgroundColor: 'rgba(0, 0, 0, 0.08)',
        borderColor: 'rgba(0, 0, 0, 0.3)',
        borderWidth: 1,
        barPercentage: 0.6,
        type: 'bar',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 10,
          font: { size: 12 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        titleColor: '#1f2937',
        bodyColor: '#4b5563',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            label += context.parsed.y + 'L';
            if (context.datasetIndex === 0) label += ` ($${data.cost[context.dataIndex]})`;
            if (context.datasetIndex === 1) label += ` (${targetPercentage[context.dataIndex]}% of target)`;
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.1)' },
        ticks: {
          callback: val => val + 'L',
          font: { size: 11 }
        },
        title: { display: true, text: 'Liters', font: { size: 12, weight: 'bold' } }
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 } }
      }
    },
    animation: { duration: isLoading ? 0 : 1000, easing: 'easeOutQuart' }
  };

  // Export CSV functionality
  const exportCSV = () => {
    const headers = ['Chemical', 'Usage (L)', 'Cost ($)', 'Target (L)', '% of Target'];
    const rows = data.labels.map((label, i) => [
      label, data.usage[i], data.cost[i], data.target[i], targetPercentage[i] + '%'
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `usage_${timeRange}.csv`;
    link.click();
  };

  // Calculate total trend for summary
  const totalTrend = data.trend.reduce((acc, val) => acc + val, 0);
  const trendText = totalTrend >= 0
    ? `Usage is ${totalTrend.toFixed(1)}L above target.`
    : `Usage is ${Math.abs(totalTrend).toFixed(1)}L below target.`;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center text-gray-800 dark:text-white">
          <FiCalendar className="mr-1 w-4 h-4" />
          <h3 className="text-sm font-medium">Chemical Usage</h3>
        </div>
        <div className="flex items-center space-x-1">
          <button
            className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 rounded"
            onClick={simulateDataLoad}
            disabled={isLoading}
          >
            <FiRefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button
            className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 rounded"
            onClick={exportCSV}
          >
            <FiDownload className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 bg-opacity-80 rounded-lg">
            <div className="animate-pulse text-gray-500 text-xs">Loading data...</div>
          </div>
        )}
        <Bar data={chartData} options={options} />
      </div>

      {/* Summary */}
      <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-lg">
        <div className="flex items-start">
          <FiInfo className="h-3 w-3 text-blue-500 mt-0.5 mr-1 flex-shrink-0" />
          <p className="text-xs text-blue-800 dark:text-blue-300">{trendText}</p>
        </div>
      </div>
    </div>
  );
}

export default UsageChart;
