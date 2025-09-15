import React, { useState } from 'react';
import {
  FiActivity,
  FiClock,
  FiTarget,
  FiShield,
  FiTrendingUp,
  FiTrendingDown,
  FiDownload,
} from 'react-icons/fi';

function PerformanceMetrics() {
  const [expandedMetric, setExpandedMetric] = useState(null);

  const metrics = [
    {
      name: 'Response Time',
      value: '2.3s',
      icon: FiClock,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
      trend: '+0.2s',
      trendColor: 'text-red-600',
      target: '<2.0s',
      status: 'needs_improvement',
      details:
        'Response time has increased slightly due to higher user traffic. Consider optimizing database queries.',
    },
    {
      name: 'Detection Accuracy',
      value: '94.2%',
      icon: FiTarget,
      color: 'text-green-600 bg-green-100 dark:bg-green-900/20',
      trend: '+2.1%',
      trendColor: 'text-green-600',
      target: '>95%',
      status: 'good',
      details:
        'Accuracy has improved significantly after the latest algorithm update. Approaching target goal.',
    },
    {
      name: 'System Uptime',
      value: '99.1%',
      icon: FiActivity,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20',
      trend: '+0.5%',
      trendColor: 'text-green-600',
      target: '>99.9%',
      status: 'average',
      details:
        'Uptime has improved but still below target due to maintenance downtime last week.',
    },
    {
      name: 'Success Rate',
      value: '96.8%',
      icon: FiShield,
      color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20',
      trend: '+1.2%',
      trendColor: 'text-green-600',
      target: '>97%',
      status: 'good',
      details:
        'Success rate continues to improve. Only minor errors in edge cases remain.',
    },
  ];

  const statusConfig = {
    good: {
      color:
        'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
      text: 'Good',
    },
    average: {
      color:
        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300',
      text: 'Average',
    },
    needs_improvement: {
      color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
      text: 'Needs Improvement',
    },
  };

  const toggleExpand = (index) => {
    setExpandedMetric(expandedMetric === index ? null : index);
  };

  // Export CSV
  const exportCSV = () => {
    const headers = ['Name,Value,Trend,Target,Status,Details'];
    const rows = metrics.map(
      (m) =>
        `${m.name},${m.value},${m.trend},${m.target},${
          statusConfig[m.status].text
        },${m.details.replace(/,/g, ';')}`
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'performance_metrics.csv';
    link.click();
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
          Performance Metrics
        </h3>
        <button
          onClick={exportCSV}
          className="flex items-center px-2 py-1 text-xs rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
        >
          <FiDownload className="mr-1 h-3 w-3" />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const StatusIcon = metric.trendColor.includes('green')
            ? FiTrendingUp
            : FiTrendingDown;
          const status = statusConfig[metric.status];

          return (
            <div
              key={index}
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden transition-all duration-200 ${
                expandedMetric === index ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
              }`}
            >
              <div
                className="p-3 cursor-pointer"
                onClick={() => toggleExpand(index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`p-2 rounded-lg ${metric.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="text-xs font-medium text-gray-900 dark:text-white truncate">
                      {metric.name}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                      {metric.value}
                    </p>
                    <div className="flex items-center justify-end mt-1">
                      <StatusIcon
                        className={`h-3 w-3 ${metric.trendColor} mr-1`}
                      />
                      <span className={`text-xs ${metric.trendColor}`}>
                        {metric.trend}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {expandedMetric === index && (
                <div className="px-3 pb-3 pt-2 bg-gray-50 dark:bg-gray-700 border-t border-gray-100 dark:border-gray-600 transition-all duration-300">
                  <p className="text-xs text-gray-700 dark:text-gray-300 break-words">
                    {metric.details}
                  </p>
                  <div className="flex items-center mt-2 flex-wrap">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Target: {metric.target}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ml-2 ${status.color}`}
                    >
                      {status.text}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Performance Summary */}
      <div className="mt-auto p-3 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800/30 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <FiActivity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <h4 className="text-xs font-medium text-blue-800 dark:text-blue-300">
            Performance Summary
          </h4>
        </div>
        <p className="text-xs text-blue-700 dark:text-blue-400 mb-2 break-words">
          System is performing well with high accuracy and uptime. Response
          times are within acceptable limits but could be improved.
        </p>
        <div className="flex items-center">
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
            Overall Status:
          </span>
          <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 px-2 py-1 rounded-full ml-2">
            Stable
          </span>
        </div>
      </div>
    </div>
  );
}

export default PerformanceMetrics;
