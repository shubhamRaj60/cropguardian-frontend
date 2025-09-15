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

  useEffect(() => setIsMounted(true), [])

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

  const metricsData = useMemo(() => [
    {
      title: 'Total Detections',
      value: state.analytics.totalDetections,
      change: '+12%',
      icon: <FiHelpCircle className="h-6 w-6" />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Total Sprays',
      value: state.analytics.totalSprays,
      change: '+8%',
      icon: <FiHelpCircle className="h-6 w-6" />,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      title: 'Detection Accuracy',
      value: `${state.analytics.accuracy}%`,
      change: '+2%',
      icon: <FiHelpCircle className="h-6 w-6" />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'System Uptime',
      value: `${state.analytics.uptime}%`,
      change: '+0.5%',
      icon: <FiHelpCircle className="h-6 w-6" />,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20'
    }
  ], [state.analytics])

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
        {/* Header */}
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
                <option key={range.value} value={range.value}>{range.label}</option>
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
        <div className={`grid ${isGridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'} gap-4 sm:gap-5`}>
          {metricsData.map((metric, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${metric.color} ${metric.bgColor}`}>{metric.icon}</div>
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

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-2">Detection Trends</h3>
            <div className="h-64 sm:h-72 overflow-auto">
              <DetectionChart timeRange={timeRange} />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-2">Pesticide Usage</h3>
            <div className="h-64 sm:h-72 overflow-auto">
              <UsageChart timeRange={timeRange} />
            </div>
          </div>
        </div>

        {/* Disease & Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-2">Disease Distribution</h3>
            <div className="h-64 sm:h-72 overflow-auto">
              <DiseaseDistribution />
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 sm:p-5 border border-gray-200 dark:border-gray-700">
            <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-2">System Performance</h3>
            <div className="h-64 sm:h-72 overflow-auto">
              <PerformanceMetrics />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
