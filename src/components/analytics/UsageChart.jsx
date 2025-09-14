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
        label: 'Actual Usage (Liters)',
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
        label: 'Target (Liters)',
        data: data.target,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        borderColor: 'rgba(0, 0, 0, 0.3)',
        borderWidth: 1,
        barPercentage: 0.6,
        type: 'bar',
      }
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            label += context.parsed.y + 'L';
            
            // Add cost information for actual usage
            if (context.datasetIndex === 0) {
              const index = context.dataIndex;
              label += ` ($${data.cost[index]})`;
            }
            
            // Add percentage for target
            if (context.datasetIndex === 1) {
              const index = context.dataIndex;
              label += ` (${targetPercentage[index]}% of target)`;
            }
            
            return label;
          }
        },
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1f2937',
        bodyColor: '#4b5563',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        boxPadding: 5,
        usePointStyle: true,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          callback: function(value) {
            return value + 'L'
          },
          font: {
            size: 11
          }
        },
        title: {
          display: true,
          text: 'Liters',
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11
          }
        },
      },
    },
    animation: {
      duration: isLoading ? 0 : 1000,
      easing: 'easeOutQuart'
    }
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header with title and controls */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center">
          <FiCalendar className="mr-1 w-4 h-4 text-gray-500" />
          <h3 className="text-sm font-medium text-gray-900 dark:text-white">Chemical Usage</h3>
        </div>
        
        <div className="flex items-center space-x-1">
          <button 
            className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 rounded"
            onClick={simulateDataLoad}
            disabled={isLoading}
          >
            <FiRefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>
      
      {/* Chart container */}
      <div className="flex-1 relative">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-800 bg-opacity-80 rounded-lg">
            <div className="animate-pulse text-gray-500 text-xs">Loading data...</div>
          </div>
        ) : null}
        <Bar data={chartData} options={options} />
      </div>
      
      {/* Summary and insights */}
      <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-lg">
        <div className="flex items-start">
          <FiInfo className="h-3 w-3 text-blue-500 mt-0.5 mr-1 flex-shrink-0" />
          <div>
            <p className="text-xs text-blue-800 dark:text-blue-300">
              {data.trend.reduce((sum, trend) => sum + trend, 0) > 0 
                ? `Usage is ${Math.abs(data.trend.reduce((sum, trend) => sum + trend, 0)).toFixed(1)}L above target.` 
                : `Usage is ${Math.abs(data.trend.reduce((sum, trend) => sum + trend, 0)).toFixed(1)}L below target.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UsageChart;