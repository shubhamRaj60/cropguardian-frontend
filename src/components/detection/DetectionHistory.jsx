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
  
  // Use real data from context if available, otherwise use mock data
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
        {
          id: 3,
          disease: 'Rust',
          confidence: 0.65,
          severity: 'medium',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
          location: 'Field A - Section 2',
          image: '/api/placeholder/150/100',
          status: 'treated',
          details: {
            description: 'Rust appears as orange or brown pustules on the undersides of leaves.',
            treatment: 'Remove and destroy infected leaves. Apply fungicide if severe.',
            prevention: 'Water at the base of plants and avoid wetting foliage.'
          }
        },
        {
          id: 4,
          disease: 'Healthy',
          confidence: 0.91,
          severity: 'none',
          timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
          location: 'Field C - Section 1',
          image: '/api/placeholder/150/100',
          status: 'healthy',
          details: {
            description: 'Plant shows no signs of disease or stress.',
            treatment: 'No treatment needed.',
            prevention: 'Continue current maintenance practices.'
          }
        },
        {
          id: 5,
          disease: 'Anthracnose',
          confidence: 0.78,
          severity: 'high',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
          location: 'Field B - Section 3',
          image: '/api/placeholder/150/100',
          status: 'treated',
          details: {
            description: 'Anthracnose causes dark, sunken lesions on leaves, stems, flowers, and fruits.',
            treatment: 'Prune affected areas and apply copper-based fungicides.',
            prevention: 'Practice crop rotation and remove plant debris.'
          }
        },
        {
          id: 6,
          disease: 'Bacterial Spot',
          confidence: 0.83,
          severity: 'high',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          location: 'Field D - Section 2',
          image: '/api/placeholder/150/100',
          status: 'pending',
          details: {
            description: 'Bacterial spot causes small, dark, necrotic spots on leaves and fruits.',
            treatment: 'Copper-based sprays can help manage the disease.',
            prevention: 'Use disease-free seeds and practice crop rotation.'
          }
        }
      ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-800 bg-red-100'
      case 'medium':
        return 'text-yellow-800 bg-yellow-100'
      case 'low':
        return 'text-blue-800 bg-blue-100'
      case 'none':
        return 'text-green-800 bg-green-100'
      default:
        return 'text-gray-800 bg-gray-100'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'treated':
        return 'text-green-800 bg-green-100'
      case 'pending':
        return 'text-yellow-800 bg-yellow-100'
      case 'healthy':
        return 'text-blue-800 bg-blue-100'
      default:
        return 'text-gray-800 bg-gray-100'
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

  // Get current items for pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = sortedHistory.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(sortedHistory.length / itemsPerPage)

  const paginate = (pageNumber) => setCurrentPage(pageNumber)

  const handleExport = () => {
    // In a real application, this would generate a CSV or PDF
    console.log('Exporting data:', sortedHistory)
    alert('Export functionality would be implemented here')
  }

  const toggleExpand = (id) => {
    setExpandedItem(expandedItem === id ? null : id)
  }

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [filter, sortBy, sortAscending])

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h3 className="text-lg font-medium text-gray-900">Detection History</h3>
        <button 
          className="btn-secondary flex items-center justify-center space-x-2 w-full sm:w-auto"
          onClick={handleExport}
        >
          <FiDownload className="h-4 w-4" />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center space-x-2">
          <FiFilter className="h-4 w-4 text-gray-500" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input-field text-sm py-2"
            aria-label="Filter detections"
          >
            <option value="all">All Detections</option>
            <option value="diseased">Diseased Plants</option>
            <option value="healthy">Healthy Plants</option>
            <option value="high">High Severity</option>
            <option value="pending">Pending Treatment</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-2">
          <FiCalendar className="h-4 w-4 text-gray-500" />
          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
            className="input-field text-sm py-2"
            aria-label="Sort detections"
          >
            <option value="recent">Most Recent</option>
            <option value="confidence">Confidence</option>
            <option value="severity">Severity</option>
            <option value="disease">Disease Name</option>
          </select>
          <button 
            onClick={() => setSortAscending(!sortAscending)}
            className="p-1 rounded hover:bg-gray-100"
            aria-label={sortAscending ? "Sort ascending" : "Sort descending"}
          >
            {sortAscending ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {currentItems.length > 0 ? (
          currentItems.map((detection) => (
            <div key={detection.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Image */}
                <div className="flex-shrink-0 mx-auto sm:mx-0">
                  <img
                    src={detection.image}
                    alt={`Detection of ${detection.disease}`}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                </div>
                
                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                    <h4 className="text-lg font-medium text-gray-900">{detection.disease}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(detection.severity)}`}>
                        {detection.severity.charAt(0).toUpperCase() + detection.severity.slice(1)}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(detection.status)}`}>
                        {detection.status.charAt(0).toUpperCase() + detection.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                    <div>
                      <span className="font-medium">Confidence:</span> {Math.round(detection.confidence * 100)}%
                    </div>
                    <div>
                      <span className="font-medium">Location:</span> {detection.location}
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <p className="text-sm text-gray-500">
                      {formatDistanceToNow(detection.timestamp, { addSuffix: true })}
                    </p>
                    <button 
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center space-x-1"
                      onClick={() => toggleExpand(detection.id)}
                      aria-expanded={expandedItem === detection.id}
                    >
                      <FiEye className="h-4 w-4" />
                      <span>{expandedItem === detection.id ? 'Hide Details' : 'View Details'}</span>
                    </button>
                  </div>

                  {/* Expandable Details */}
                  {expandedItem === detection.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <h5 className="font-medium text-gray-900 mb-2">Details</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <h6 className="font-medium text-gray-700">Description</h6>
                          <p className="text-gray-600">{detection.details.description}</p>
                        </div>
                        <div>
                          <h6 className="font-medium text-gray-700">Treatment</h6>
                          <p className="text-gray-600">{detection.details.treatment}</p>
                        </div>
                        <div>
                          <h6 className="font-medium text-gray-700">Prevention</h6>
                          <p className="text-gray-600">{detection.details.prevention}</p>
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
            <p className="text-gray-500">No detection history found</p>
            <p className="text-sm text-gray-400 mt-2">Try adjusting your filters</p>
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
              className="px-3 py-1 rounded border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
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
                    : 'border-gray-300 text-gray-700'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 rounded border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </nav>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-gray-900">{detectionHistory.length}</p>
            <p className="text-sm text-gray-500">Total Detections</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-red-600">
              {detectionHistory.filter(d => d.severity === 'high').length}
            </p>
            <p className="text-sm text-gray-500">High Severity</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-600">
              {detectionHistory.filter(d => d.status === 'pending').length}
            </p>
            <p className="text-sm text-gray-500">Pending</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">
              {detectionHistory.filter(d => d.status === 'treated').length}
            </p>
            <p className="text-sm text-gray-500">Treated</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetectionHistory