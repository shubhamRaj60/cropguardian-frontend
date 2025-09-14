import React, { useState } from 'react'
import { 
  FiCamera, 
  FiDroplet, 
  FiAlertTriangle, 
  FiCheckCircle, 
  FiInfo,
  FiFilter,
  FiChevronDown,
  FiChevronUp,
  FiRefreshCw
} from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'

function ActivityFeed() {
  const [filter, setFilter] = useState('all')
  const [expandedItem, setExpandedItem] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  const activities = [
    {
      id: 1,
      type: 'detection',
      message: 'Leaf blight detected in Field A',
      description: 'Early-stage leaf blight identified in the northeast quadrant. Recommended treatment: Fungicide spray.',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      icon: FiCamera,
      color: 'from-blue-500 to-cyan-400 text-white',
      ringColor: 'ring-blue-200',
      severity: 'high',
      field: 'Field A',
      actionRequired: true
    },
    {
      id: 2,
      type: 'spray',
      message: 'Automatic spray initiated for Field A',
      description: 'Preventative fungicide application started. Expected completion in 15 minutes.',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      icon: FiDroplet,
      color: 'from-green-500 to-emerald-400 text-white',
      ringColor: 'ring-green-200',
      severity: 'low',
      field: 'Field A',
      actionRequired: false
    },
    {
      id: 3,
      type: 'alert',
      message: 'Tank A level is low (below 20%)',
      description: 'Pesticide tank is running low. Please refill to ensure continuous operation.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      icon: FiAlertTriangle,
      color: 'from-amber-500 to-yellow-400 text-white',
      ringColor: 'ring-amber-200',
      severity: 'medium',
      field: 'Tank A',
      actionRequired: true
    },
    {
      id: 4,
      type: 'system',
      message: 'System health check completed successfully',
      description: 'All systems operating normally. Camera, sensors, and spray mechanisms are functioning properly.',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      icon: FiCheckCircle,
      color: 'from-teal-500 to-green-400 text-white',
      ringColor: 'ring-teal-200',
      severity: 'low',
      field: 'System',
      actionRequired: false
    },
    {
      id: 5,
      type: 'detection',
      message: 'Powdery mildew detected in Field B',
      description: 'Early signs of powdery mildew detected. Recommended treatment: Sulfur-based fungicide.',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      icon: FiCamera,
      color: 'from-blue-500 to-cyan-400 text-white',
      ringColor: 'ring-blue-200',
      severity: 'medium',
      field: 'Field B',
      actionRequired: true
    }
  ]

  const filterOptions = [
    { value: 'all', label: 'All Activities' },
    { value: 'detection', label: 'Disease Detections' },
    { value: 'spray', label: 'Spray Activities' },
    { value: 'alert', label: 'Alerts' },
    { value: 'system', label: 'System Updates' }
  ]

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === filter)

  const getSeverityText = (severity) => {
    switch(severity) {
      case 'high': return 'High Priority'
      case 'medium': return 'Medium Priority'
      case 'low': return 'Low Priority'
      default: return ''
    }
  }

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  const toggleFilters = () => {
    setShowFilters(!showFilters)
  }

  const refreshActivities = () => {
    // In a real app, this would fetch new data
    console.log("Refreshing activities...")
  }

  return (
    <motion.div 
      className="bg-white rounded-2xl p-6 shadow-xl shadow-indigo-100/50"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={refreshActivities}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Refresh activities"
          >
            <FiRefreshCw className="h-5 w-5 text-gray-600" />
          </button>
          <div className="relative">
            <button 
              onClick={toggleFilters}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <FiFilter className="h-4 w-4" />
              <span className="text-sm font-medium">
                {filterOptions.find(opt => opt.value === filter)?.label}
              </span>
              {showFilters ? (
                <FiChevronUp className="h-4 w-4" />
              ) : (
                <FiChevronDown className="h-4 w-4" />
              )}
            </button>
            
            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10"
                >
                  {filterOptions.map(option => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setFilter(option.value)
                        setShowFilters(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                        filter === option.value ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {filteredActivities.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FiInfo className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p>No activities found for this filter.</p>
        </div>
      ) : (
        <div className="relative pl-4 border-l-2 border-dashed border-gray-200">
          <AnimatePresence>
            {filteredActivities.map((activity) => {
              const Icon = activity.icon
              return (
                <motion.div 
                  key={activity.id} 
                  className="mb-6"
                  variants={itemVariants}
                  layout
                >
                  <div 
                    className={`flex items-start p-4 rounded-xl cursor-pointer transition-all ${
                      expandedItem === activity.id 
                        ? 'bg-blue-50 border border-blue-200' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setExpandedItem(expandedItem === activity.id ? null : activity.id)}
                  >
                    {/* Icon with gradient and ring */}
                    <div 
                      className={`flex-shrink-0 absolute -left-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br ring-8 ring-white ${activity.color} ${activity.ringColor}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    
                    {/* Message and Timestamp */}
                    <div className="pl-8 flex-1">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-semibold text-gray-800">{activity.message}</p>
                            {activity.actionRequired && (
                              <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                                Action Required
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-sm text-gray-500">
                              {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                            </span>
                            <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                              {activity.field}
                            </span>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getSeverityColor(activity.severity)}`}>
                              {getSeverityText(activity.severity)}
                            </span>
                          </div>
                        </div>
                        {expandedItem === activity.id ? (
                          <FiChevronUp className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                        ) : (
                          <FiChevronDown className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                        )}
                      </div>
                      
                      <AnimatePresence>
                        {expandedItem === activity.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3"
                          >
                            <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
                            {activity.actionRequired && (
                              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors">
                                Take Action
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button className="w-full text-center text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-300 py-2 rounded-lg hover:bg-indigo-50 flex items-center justify-center gap-2">
          View All Activity
          <FiChevronDown className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  )
}

export default ActivityFeed