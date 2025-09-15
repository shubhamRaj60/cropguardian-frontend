import React, { useState, useEffect } from 'react'
import { FiCalendar, FiFilter, FiDownload, FiEye, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { useApp } from '../../context/AppContext.jsx'
import { formatDistanceToNow } from 'date-fns'

function DetectionHistory() {
  const { state } = useApp()
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('recent')
  const [sortAscending, setSortAscending] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)
  const [expandedItem, setExpandedItem] = useState(null)

  // Mock data if context empty
  const detectionHistory = state.detectionHistory?.length > 0
    ? state.detectionHistory
    : [
        {
          id: 1,
          disease: 'Leaf Blight',
          confidence: 0.87,
          severity: 'high',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
          location: 'Field A - Section 3',
          image: '/api/placeholder/150/100',
          status: 'treated',
          details: {
            description: 'Leaf blight is a common fungal disease affecting many crops.',
            treatment: 'Apply fungicide and remove affected leaves.',
            prevention: 'Ensure proper spacing and airflow between plants.'
          }
        },
        {
          id: 2,
          disease: 'Powdery Mildew',
          confidence: 0.72,
          severity: 'medium',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
          location: 'Field B - Section 1',
          image: '/api/placeholder/150/100',
          status: 'pending',
          details: {
            description: 'Powdery mildew appears as white powdery spots on leaves and stems.',
            treatment: 'Apply sulfur or potassium bicarbonate-based fungicides.',
            prevention: 'Avoid overhead watering and improve air circulation.'
          }
        },
      ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-800 bg-red-100 dark:text-red-300 dark:bg-red-900/40'
      case 'medium':
        return 'text-yellow-800 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/40'
      case 'low':
        return 'text-blue-800 bg-blue-100 dark:text-blue-300 dark:bg-blue-900/40'
      case 'none':
        return 'text-green-800 bg-green-100 dark:text-green-300 dark:bg-green-900/40'
      default:
        return 'text-gray-800 bg-gray-100 dark:text-gray-300 dark:bg-gray-800'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'treated':
        return 'text-green-800 bg-green-100 dark:text-green-300 dark:bg-green-900/40'
      case 'pending':
        return 'text-yellow-800 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/40'
      case 'healthy':
        return 'text-blue-800 bg-blue-100 dark:text-blue-300 dark:bg-blue-900/40'
      default:
        return 'text-gray-800 bg-gray-100 dark:text-gray-300 dark:bg-gray-800'
    }
  }

  const handleSort = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortAscending(!sortAscending)
    } else {
      setSortBy(newSortBy)
      setSortAscending(false)
    }
  }

  const filteredHistory = detectionHistory.filter(item => {
    if (filter === 'all') return true
    if (filter === 'diseased') return item.severity !== 'none'
    if (filter === 'healthy') return item.severity === 'none'
    if (filter === 'high') return item.severity === 'high'
    if (filter === 'pending') return item.status === 'pending'
    return true
  })

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    let comparison = 0
    if (sortBy === 'recent') {
      comparison = new Date(b.timestamp) - new Date(a.timestamp)
    } else if (sortBy === 'confidence') {
      comparison = b.confidence - a.confidence
    } else if (sortBy === 'severity') {
      const severityOrder = { 'high': 3, 'medium': 2, 'low': 1, 'none': 0 }
      comparison = severityOrder[b.severity] - severityOrder[a.severity]
    } else if (sortBy === 'disease') {
      comparison = a.disease.localeCompare(b.disease)
    }
    return sortAscending ? comparison : -comparison
  })

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = sortedHistory.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage)

  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  const handleExport = () => {
    console.log('Exporting data:', sortedHistory)
    alert('Export functionality would be implemented here')
  }

  const toggleExpand = (id) => {
    setExpandedItem(expandedItem === id ? null : id)
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [filter, sortBy, sortAscending])

  return (
    <div className="card bg-white dark:bg-gray-900 dark:border-gray-700 transition-colors duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Detection History</h3>
        <button 
          className="btn-secondary flex items-center justify-center space-x-2 w-full sm:w-auto dark:bg-gray-800 dark:text-gray-200 hover:dark:bg-gray-700"
          onClick={handleExport}
        >
          <FiDownload className="h-4 w-4" />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filters + Sorting */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center space-x-2">
          <FiFilter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-field text-sm py-2 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
          >
            <option value="all">All Detections</option>
            <option value="diseased">Diseased Plants</option>
            <option value="healthy">Healthy Plants</option>
            <option value="high">High Severity</option>
            <option value="pending">Pending Treatment</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <FiCalendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
            className="input-field text-sm py-2 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700"
          >
            <option value="recent">Most Recent</option>
            <option value="confidence">Confidence</option>
            <option value="severity">Severity</option>
            <option value="disease">Disease Name</option>
          </select>
          <button 
            onClick={() => setSortAscending(!sortAscending)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {sortAscending ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {currentItems.length > 0 ? (
          currentItems.map((detection) => (
            <div key={detection.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Image */}
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <img
                    src={detection.image}
                    alt={`Detection of ${detection.disease}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                </div>
                
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-gray-100">{detection.disease}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(detection.severity)}`}>
                        {detection.severity.charAt(0).toUpperCase() + detection.severity.slice(1)}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(detection.status)}`}>
                        {detection.status.charAt(0).toUpperCase() + detection.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300 mb-3">
                    <div>
                      <span className="font-medium">Confidence:</span> {Math.round(detection.confidence * 100)}%
                    </div>
                    <div>
                      <span className="font-medium">Location:</span> {detection.location}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDistanceToNow(detection.timestamp, { addSuffix: true })}
                    </p>
                    <button 
                      className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium flex items-center space-x-1"
                      onClick={() => toggleExpand(detection.id)}
                    >
                      <FiEye className="h-4 w-4" />
                      <span>{expandedItem === detection.id ? 'Hide Details' : 'View Details'}</span>
                    </button>
                  </div>

                  {/* Expand Section */}
                  {expandedItem === detection.id && (
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Details</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <h6 className="font-medium text-gray-700 dark:text-gray-300">Description</h6>
                          <p className="text-gray-600 dark:text-gray-400">{detection.details.description}</p>
                        </div>
                        <div>
                          <h6 className="font-medium text-gray-700 dark:text-gray-300">Treatment</h6>
                          <p className="text-gray-600 dark:text-gray-400">{detection.details.treatment}</p>
                        </div>
                        <div>
                          <h6 className="font-medium text-gray-700 dark:text-gray-300">Prevention</h6>
                          <p className="text-gray-600 dark:text-gray-400">{detection.details.prevention}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">No detection history found</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Try adjusting your filters</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => paginate(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => paginate(page)}
                className={`px-3 py-1 rounded border ${
                  currentPage === page 
                    ? 'border-primary-500 bg-primary-500 text-white' 
                    : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        </div>
      )}

      {/* Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{detectionHistory.length}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Total Detections</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-red-600">
              {detectionHistory.filter(d => d.severity === 'high').length}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">High Severity</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600">
              {detectionHistory.filter(d => d.status === 'pending').length}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">
              {detectionHistory.filter(d => d.status === 'treated').length}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Treated</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetectionHistory
