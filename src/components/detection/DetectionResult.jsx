import React from 'react'
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiDroplet, FiClock, FiMapPin } from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

function DetectionResult({ detection, isAnalyzing }) {
  if (isAnalyzing) {
    return (
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Analysis in Progress</h3>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Processing image...</p>
          <p className="text-sm text-gray-500 mt-2">This may take a few seconds</p>
        </div>
      </div>
    )
  }

  if (!detection) {
    return (
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Detection Results</h3>
        <div className="text-center py-8">
          <FiInfo className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No analysis results yet</p>
          <p className="text-sm text-gray-500 mt-2">
            Upload an image or start live detection to see results
          </p>
        </div>
      </div>
    )
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-100'
      case 'medium':
        return 'text-yellow-600 bg-yellow-100'
      case 'low':
        return 'text-blue-600 bg-blue-100'
      case 'none':
        return 'text-green-600 bg-green-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <FiAlertTriangle className="h-5 w-5" />
      case 'medium':
        return <FiAlertTriangle className="h-5 w-5" />
      case 'low':
        return <FiInfo className="h-5 w-5" />
      case 'none':
        return <FiCheckCircle className="h-5 w-5" />
      default:
        return <FiInfo className="h-5 w-5" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Detection Results</h3>
        
        {/* Disease Info */}
        <div className="text-center mb-6">
          <div className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-medium ${getSeverityColor(detection.severity)} mb-3`}>
            {getSeverityIcon(detection.severity)}
            <span className="ml-2">{detection.disease}</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {Math.round(detection.confidence * 100)}%
          </p>
          <p className="text-sm text-gray-500">Confidence Level</p>
        </div>

        {/* Detection Details */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Severity</span>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityColor(detection.severity)}`}>
              {detection.severity}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Location</span>
            <span className="text-sm font-medium text-gray-900">{detection.location}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Detected</span>
            <span className="text-sm font-medium text-gray-900">
              {formatDistanceToNow(new Date(detection.timestamp), { addSuffix: true })}
            </span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h4 className="text-lg font-medium text-gray-900 mb-4">Recommendations</h4>
        <div className="space-y-3">
          {detection.recommendations.map((recommendation, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
              </div>
              <p className="text-sm text-gray-700">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {detection.severity !== 'none' && (
          <button className="w-full btn-primary flex items-center justify-center space-x-2">
            <FiDroplet className="h-4 w-4" />
            <span>Apply Pesticide</span>
          </button>
        )}
        
        <button className="w-full btn-secondary flex items-center justify-center space-x-2">
          <FiMapPin className="h-4 w-4" />
          <span>Mark Location</span>
        </button>
        
        <button className="w-full btn-secondary flex items-center justify-center space-x-2">
          <FiClock className="h-4 w-4" />
          <span>Schedule Follow-up</span>
        </button>
      </div>

      {/* Image Preview */}
      {detection.image && (
        <div className="card">
          <h4 className="text-lg font-medium text-gray-900 mb-4">Captured Image</h4>
          <div className="relative">
            <img
              src={detection.image}
              alt="Detection result"
              className="w-full rounded-lg shadow-sm"
            />
            <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
              {Math.round(detection.confidence * 100)}% confidence
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DetectionResult