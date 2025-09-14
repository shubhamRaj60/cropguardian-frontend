import React, { useState, useMemo } from 'react';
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

  // Function to get mock data based on selected time range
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

  // Calculate summary statistics
  const totalDetections = data.diseaseDetections.reduce((sum, val) => sum + val, 0);
  const totalSprays = data.sprayOperations.reduce((sum, val) => sum + val, 0);
  const detectionRate = totalDetections > 0 ? Math.round((totalSprays / totalDetections) * 100) : 0;

  // Chart.js data structure
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Disease Detections',
        data: data.diseaseDetections,
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: 'rgb(239, 68, 68)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(239, 68, 68)',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Spray Operations',
        data: data.sprayOperations,
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: 'rgb(16, 185, 129)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(16, 185, 129)',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  // Chart.js options for styling and interaction
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1F2937',
        bodyColor: '#4B5563',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw}`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 12
          }
        },
        title: {
          display: true,
          text: 'Number of Events',
          font: {
            size: 13,
            weight: 'normal'
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12
          }
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
    onHover: (event, chartElement) => {
      // Highlight the hovered data point
      if (chartElement.length > 0) {
        const index = chartElement[0].index;
        setSelectedDataPoint(index);
      } else {
        setSelectedDataPoint(null);
      }
    },
  };

  return (
    <div className="h-full flex flex-col">
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-100 dark:border-red-800/30">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            <span className="text-sm font-medium text-red-700 dark:text-red-300">Detections</span>
          </div>
          <p className="text-lg font-bold text-red-900 dark:text-red-100 mt-1">{totalDetections}</p>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-100 dark:border-green-800/30">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            <span className="text-sm font-medium text-green-700 dark:text-green-300">Spray Operations</span>
          </div>
          <p className="text-lg font-bold text-green-900 dark:text-green-100 mt-1">{totalSprays}</p>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800/30">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Response Rate</span>
          </div>
          <p className="text-lg font-bold text-blue-900 dark:text-blue-100 mt-1">{detectionRate}%</p>
        </div>
      </div>

      {/* Chart container */}
      <div className="flex-1">
        <Line data={chartData} options={chartOptions} />
      </div>

      {/* Chart interpretation */}
      <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-start">
          <div className="flex-shrink-0 mt-0.5">
            <FiInfo className="w-4 h-4 text-blue-500" />
          </div>
          <div className="ml-2">
            <p className="text-xs font-medium text-gray-900 dark:text-gray-200">How to read this chart</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              The <span className="text-red-500 font-medium">red line</span> shows disease detections. 
              The <span className="text-green-500 font-medium">green line</span> shows spray operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetectionChart;