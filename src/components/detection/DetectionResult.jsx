import React from 'react'
import {
  FiCheckCircle,
  FiAlertTriangle,
  FiInfo,
  FiDroplet,
  FiClock,
  FiMapPin
} from 'react-icons/fi'
import { formatDistanceToNow } from 'date-fns'

function DetectionResult({ detection, isAnalyzing }) {
  if (isAnalyzing) {
    return (
      <div className="card animate-pulse">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Analysis in Progress
        </h3>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-700 dark:text-gray-300">Processing image...</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">This may take a few seconds</p>
        </div>
      </div>
    )
  }

  if (!detection) {
    return (
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Detection Results
        </h3>
        <div className="text-center py-8">
          <FiInfo className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <p className="text-gray-700 dark:text-gray-300">No analysis results yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Upload an image or start live detection to see results
          </p>
        </div>
      </div>
    )
  }

  const getSeverityStyle = (severity) => {
    const styles = {
      high: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 border-red-300 dark:border-red-700',
      medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700',
      low: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border-blue-300 dark:border-blue-700',
      none: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border-green-300 dark:border-green-700'
    }
    return styles[severity] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-300 dark:border-gray-700'
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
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
      {/* Main Result */}
      <div className="card transition duration-300 hover:shadow-md">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Detection Results
        </h3>

        {/* Disease Badge */}
        <div className="text-center mb-6">
          <div
            className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-medium border ${getSeverityStyle(
              detection.severity
            )} shadow-sm`}
          >
            {getSeverityIcon(detection.severity)}
            <span className="ml-2 capitalize">{detection.disease}</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-3">
            {Math.round(detection.confidence * 100)}%
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Confidence Level</p>
        </div>

        {/* Details */}
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Severity</span>
            <span
              className={`px-2 py-1 text-xs font-semibold rounded-full border ${getSeverityStyle(
                detection.severity
              )}`}
            >
              {detection.severity}
            </span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Location</span>
            <span className="text-sm font-medium text-gray-900 dark:text-gray-200">{detection.location}</span>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Detected</span>
            <span className="text-sm font-medium text-gray-900 dark:text-gray-200">
              {formatDistanceToNow(new Date(detection.timestamp), { addSuffix: true })}
            </span>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Recommendations</h4>
        <ul className="space-y-3">
          {detection.recommendations.map((rec, i) => (
            <li
              key={i}
              className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="grid gap-3">
        {detection.severity !== 'none' && (
          <button className="btn-primary w-full flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition">
            <FiDroplet className="h-4 w-4" />
            <span>Apply Pesticide</span>
          </button>
        )}

        <button className="btn-secondary w-full flex items-center justify-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700">
          <FiMapPin className="h-4 w-4" />
          <span>Mark Location</span>
        </button>

        <button className="btn-secondary w-full flex items-center justify-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700">
          <FiClock className="h-4 w-4" />
          <span>Schedule Follow-up</span>
        </button>
      </div>

      {/* Image Preview */}
      {detection.image && (
        <div className="card">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Captured Image</h4>
          <div className="relative">
            <img
              src={detection.image}
              alt="Detection result"
              className="w-full rounded-lg shadow-md"
            />
            <div className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs">
              {Math.round(detection.confidence * 100)}% confidence
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DetectionResult
