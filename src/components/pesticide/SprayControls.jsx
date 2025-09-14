import React, { useState, useEffect } from 'react'
import { FiPlay, FiPause, FiSettings, FiTarget, FiClock, FiDroplet, FiAlertTriangle, FiInfo } from 'react-icons/fi'
import { useApp } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

function SprayControls() {
  const { state, dispatch, actionTypes } = useApp()
  const [isSpraying, setIsSpraying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [spraySettings, setSpraySettings] = useState({
    duration: state.settings.sprayDuration,
    intensity: 'medium',
    coverage: 'targeted',
    pesticide: 'auto'
  })

  // Countdown timer effect
  useEffect(() => {
    let timer
    if (isSpraying && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => prev - 1)
      }, 1000)
    } else if (isSpraying && timeRemaining === 0) {
      completeSprayOperation()
    }
    
    return () => clearInterval(timer)
  }, [isSpraying, timeRemaining])

  const handleStartSpray = () => {
    if (state.tankLevel < 10) {
      toast.error('Tank level too low for spraying')
      return
    }

    setShowConfirmModal(true)
  }

  const confirmSprayStart = () => {
    setIsSpraying(true)
    setTimeRemaining(spraySettings.duration)
    setShowConfirmModal(false)
    
    toast.success('Spray operation started', {
      icon: '🚀',
      duration: 3000
    })
  }

  const completeSprayOperation = () => {
    setIsSpraying(false)
    dispatch({
      type: actionTypes.UPDATE_TANK_LEVEL,
      payload: Math.max(0, state.tankLevel - calculateSprayUsage())
    })
    
    toast.success('Spray operation completed successfully', {
      icon: '✅',
      duration: 4000
    })
  }

  const handleStopSpray = () => {
    setIsSpraying(false)
    setTimeRemaining(0)
    toast.info('Spray operation stopped manually', {
      icon: '⏹️',
      duration: 3000
    })
  }

  const handleSettingsChange = (key, value) => {
    setSpraySettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const calculateSprayUsage = () => {
    // Calculate usage based on intensity and duration
    const intensityRates = {
      low: 2,    // 2L/min
      medium: 4, // 4L/min
      high: 6    // 6L/min
    }
    
    const rate = intensityRates[spraySettings.intensity] || 4
    return (rate * spraySettings.duration) / 60
  }

  const getIntensityLabel = (intensity) => {
    const labels = {
      low: 'Low (2L/min)',
      medium: 'Medium (4L/min)',
      high: 'High (6L/min)'
    }
    return labels[intensity] || intensity
  }

  const getCoverageLabel = (coverage) => {
    const labels = {
      targeted: 'Targeted Spray',
      area: 'Area Coverage',
      full: 'Full Field'
    }
    return labels[coverage] || coverage
  }

  const pesticideOptions = [
    { value: 'auto', label: 'Auto Select', description: 'Automatically choose based on disease detection' },
    { value: 'fungicide', label: 'Fungicide A', description: 'Effective against fungal infections' },
    { value: 'insecticide', label: 'Insecticide B', description: 'Controls common pests' },
    { value: 'herbicide', label: 'Herbicide C', description: 'Targets unwanted vegetation' }
  ]

  const intensityOptions = [
    { value: 'low', label: 'Low (2L/min)', description: 'Gentle application for delicate plants' },
    { value: 'medium', label: 'Medium (4L/min)', description: 'Standard application rate' },
    { value: 'high', label: 'High (6L/min)', description: 'Heavy application for severe infestations' }
  ]

  const coverageOptions = [
    { value: 'targeted', label: 'Targeted Spray', description: 'Focus on specific affected areas' },
    { value: 'area', label: 'Area Coverage', description: 'Cover moderate-sized sections' },
    { value: 'full', label: 'Full Field', description: 'Complete field coverage' }
  ]

  return (
    <div className="space-y-6">
      {/* Status Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Tank Level</p>
              <p className="text-2xl font-bold text-blue-900">{state.tankLevel}L</p>
              <p className="text-xs text-blue-600 mt-1">
                {state.tankLevel < 10 ? 'Low - Refill soon' : 'Adequate for spraying'}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <FiDroplet className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">Estimated Usage</p>
              <p className="text-2xl font-bold text-green-900">{calculateSprayUsage().toFixed(1)}L</p>
              <p className="text-xs text-green-600 mt-1">
                Based on current settings
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <FiInfo className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4 bg-purple-50 border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-800">Auto-Spray</p>
              <p className="text-2xl font-bold text-purple-900">
                {state.settings.autoSpray ? 'Active' : 'Inactive'}
              </p>
              <p className="text-xs text-purple-600 mt-1">
                {state.settings.autoSpray ? 'Will trigger automatically' : 'Manual control only'}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <FiSettings className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Control Panel */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Spray Controls</h3>
        
        {/* Control Buttons */}
        <div className="flex items-center justify-center space-x-4 mb-8">
          {!isSpraying ? (
            <button
              onClick={handleStartSpray}
              disabled={state.tankLevel < 10}
              className="btn-primary flex items-center space-x-2 px-8 py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiPlay className="h-6 w-6" />
              <span>Start Spray</span>
            </button>
          ) : (
            <button
              onClick={handleStopSpray}
              className="btn-danger flex items-center space-x-2 px-8 py-4 text-lg"
            >
              <FiPause className="h-6 w-6" />
              <span>Stop Spray</span>
            </button>
          )}
        </div>

        {/* Spray Status */}
        {isSpraying && (
          <div className="mb-6">
            <div className="text-center mb-4">
              <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full mb-3">
                <div className="animate-pulse w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                Spraying in progress...
              </div>
              <div className="text-2xl font-bold text-gray-900">
                {timeRemaining}s remaining
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div
                className="h-2 rounded-full bg-green-500 transition-all duration-1000 ease-linear"
                style={{ width: `${(timeRemaining / spraySettings.duration) * 100}%` }}
              />
            </div>
            
            <div className="flex justify-between text-sm text-gray-500">
              <span>Started</span>
              <span>Complete in {timeRemaining}s</span>
            </div>
          </div>
        )}

        {/* Current Settings Display */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <FiClock className="h-5 w-5 text-gray-600 mx-auto mb-1" />
            <p className="text-sm text-gray-600">Duration</p>
            <p className="text-lg font-semibold text-gray-900">{spraySettings.duration}s</p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <FiDroplet className="h-5 w-5 text-gray-600 mx-auto mb-1" />
            <p className="text-sm text-gray-600">Intensity</p>
            <p className="text-lg font-semibold text-gray-900 capitalize">
              {getIntensityLabel(spraySettings.intensity)}
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <FiTarget className="h-5 w-5 text-gray-600 mx-auto mb-1" />
            <p className="text-sm text-gray-600">Coverage</p>
            <p className="text-lg font-semibold text-gray-900 capitalize">
              {getCoverageLabel(spraySettings.coverage)}
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <FiSettings className="h-5 w-5 text-gray-600 mx-auto mb-1" />
            <p className="text-sm text-gray-600">Pesticide</p>
            <p className="text-lg font-semibold text-gray-900 capitalize">
              {pesticideOptions.find(p => p.value === spraySettings.pesticide)?.label || 'Auto'}
            </p>
          </div>
        </div>
      </div>

      {/* Spray Settings */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center">
          <FiSettings className="mr-2" />
          Spray Settings
        </h3>
        
        <div className="space-y-6">
          {/* Duration Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Spray Duration (seconds)
            </label>
            <div className="flex items-center space-x-4">
              <input
                type="range"
                id="sprayDuration"
                name="sprayDuration"
                min="5"
                max="60"
                step="5"
                value={spraySettings.duration}
                onChange={(e) => handleSettingsChange('duration', parseInt(e.target.value))}
                className="flex-1"
                disabled={isSpraying}
              />
              <span className="text-sm font-medium text-gray-900 w-12">
                {spraySettings.duration}s
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Longer durations will use more pesticide
            </p>
          </div>

          {/* Pesticide Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pesticide Type
            </label>
            <select
              id="sprayPesticideType"
              name="sprayPesticideType"
              value={spraySettings.pesticide}
              onChange={(e) => handleSettingsChange('pesticide', e.target.value)}
              className="input-field"
              disabled={isSpraying}
            >
              {pesticideOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              {pesticideOptions.find(p => p.value === spraySettings.pesticide)?.description}
            </p>
          </div>

          {/* Intensity Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Spray Intensity
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {intensityOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleSettingsChange('intensity', option.value)}
                  disabled={isSpraying}
                  className={`p-3 text-sm font-medium rounded-lg border transition-colors text-left ${
                    spraySettings.intensity === option.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  } ${isSpraying ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs opacity-75 mt-1">{option.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Coverage Setting */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Coverage Area
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {coverageOptions.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleSettingsChange('coverage', option.value)}
                  disabled={isSpraying}
                  className={`p-3 text-sm font-medium rounded-lg border transition-colors text-left ${
                    spraySettings.coverage === option.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                  } ${isSpraying ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs opacity-75 mt-1">{option.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Auto Spray Settings */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
          <FiTarget className="mr-2" />
          Automatic Spray Settings
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Auto Spray</p>
              <p className="text-sm text-gray-500">Automatically spray when diseases are detected</p>
            </div>
            <button
              onClick={() => dispatch({
                type: actionTypes.UPDATE_SETTINGS,
                payload: { autoSpray: !state.settings.autoSpray }
              })}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                state.settings.autoSpray ? 'bg-primary-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  state.settings.autoSpray ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Detection Threshold</p>
              <p className="text-sm text-gray-500">Minimum confidence for auto spray</p>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={state.settings.detectionThreshold}
                onChange={(e) => dispatch({
                  type: actionTypes.UPDATE_SETTINGS,
                  payload: { detectionThreshold: parseFloat(e.target.value) }
                })}
                className="w-20"
              />
              <span className="text-sm font-medium text-gray-900 w-12">
                {Math.round(state.settings.detectionThreshold * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Confirm Spray Operation</h3>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <div className="flex items-start">
                <FiAlertTriangle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">Operation Summary</p>
                  <ul className="text-sm text-yellow-700 mt-1 list-disc list-inside">
                    <li>Duration: {spraySettings.duration} seconds</li>
                    <li>Intensity: {getIntensityLabel(spraySettings.intensity)}</li>
                    <li>Coverage: {getCoverageLabel(spraySettings.coverage)}</li>
                    <li>Estimated usage: {calculateSprayUsage().toFixed(1)}L</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              This operation will use approximately {calculateSprayUsage().toFixed(1)}L from your tank. 
              Please ensure you have adequate supply before proceeding.
            </p>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={confirmSprayStart}
                className="btn-primary"
              >
                Confirm & Start Spraying
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SprayControls