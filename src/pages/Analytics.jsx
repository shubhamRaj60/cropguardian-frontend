import React, { useState, useEffect, useMemo } from 'react'
import { useApp } from '../context/AppContext.jsx'
import DetectionChart from '../components/analytics/DetectionChart'
import UsageChart from '../components/analytics/UsageChart'
import PerformanceMetrics from '../components/analytics/PerformanceMetrics'
import DiseaseDistribution from '../components/analytics/DiseaseDistribution'
import { FiGrid, FiList, FiHelpCircle, FiDownload, FiRefreshCw } from 'react-icons/fi'

function Analytics() {
  const { state, refreshAnalytics } = useApp()
  const [timeRange, setTimeRange] = useState('7d')
  const [isGridView, setIsGridView] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Ensure proper hydration and avoid SSR issues with dark mode
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await refreshAnalytics()
    setIsRefreshing(false)
  }

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ]

  // Memoized metrics data to prevent unnecessary re-renders
  const metricsData = useMemo(() => [
    {
      title: 'Total Detections',
      value: state.analytics.totalDetections,
      change: '+12%',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Total Sprays',
      value: state.analytics.totalSprays,
      change: '+8%',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Detection Accuracy',
      value: `${state.analytics.accuracy}%`,
      change: '+2%',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'System Uptime',
      value: `${state.analytics.uptime}%`,
      change: '+0.5%',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ], [state.analytics])

  // Don't render until mounted to avoid hydration issues
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
          <div className="text-gray-500 dark:text-gray-400">Loading analytics dashboard...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Analytics & Reports</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Monitor system performance and analyze disease detection patterns
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setIsGridView(true)}
                className={`p-2 rounded-md text-xs sm:text-sm font-medium flex items-center gap-1 ${isGridView 
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <FiGrid className="w-4 h-4" /> Grid View
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={`p-2 rounded-md text-xs sm:text-sm font-medium flex items-center gap-1 ${!isGridView 
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
              >
                <FiList className="w-4 h-4" /> List View
              </button>
            </div>
            
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md py-2 px-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-auto"
            >
              {timeRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>

            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-md bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors flex items-center gap-1"
            >
              <FiRefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="text-xs sm:text-sm">Refresh</span>
            </button>

            <button className="p-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-1">
              <FiDownload className="w-4 h-4" />
              <span className="text-xs sm:text-sm">Export</span>
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {metricsData.map((metric, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${metric.color} ${metric.bgColor}`}>
                  {metric.icon}
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${metric.change.includes('+') ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                  {metric.change}
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{metric.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Detection Trends */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-5">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">Detection Trends</h3>
              <button className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                View report
              </button>
            </div>
            <div className="h-64 sm:h-72">
              <DetectionChart timeRange={timeRange} />
            </div>
          </div>

          {/* Pesticide Usage */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-5">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">Pesticide Usage</h3>
              <button className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                View report
              </button>
            </div>
            <div className="h-64 sm:h-72">
              <UsageChart timeRange={timeRange} />
            </div>
          </div>
        </div>

        {/* Disease Distribution and Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Disease Distribution */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-5">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">Disease Distribution</h3>
              <button className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                View details
              </button>
            </div>
            <div className="h-64 sm:h-72">
              <DiseaseDistribution />
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4 sm:mb-5">
              <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">System Performance</h3>
              <button className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                View details
              </button>
            </div>
            <div className="h-64 sm:h-72">
              <PerformanceMetrics />
            </div>
          </div>
        </div>

        {/* Detailed Reports */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-4 sm:mb-6">Monthly Summary</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 sm:p-5 text-center transition-all duration-200 hover:shadow-md">
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">156</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Disease Detections</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">This month</div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 sm:p-5 text-center transition-all duration-200 hover:shadow-md">
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">89</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Spray Operations</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">This month</div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 sm:p-5 text-center transition-all duration-200 hover:shadow-md">
              <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">24.5L</div>
              <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">Pesticide Used</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">This month</div>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 rounded-xl p-4 sm:p-5 mt-6 sm:mt-8">
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-0.5">
              <FiHelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800 dark:text-blue-300">Understanding your analytics</h3>
              <div className="mt-2 text-sm text-blue-700 dark:text-blue-400">
                <p>
                  This dashboard provides insights into disease detection patterns, pesticide usage, and system performance. 
                  Use the time range selector to view data for different periods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics