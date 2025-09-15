import React, { useState, useEffect } from 'react'
import {
  FiPlay,
  FiPause,
  FiSettings,
  FiTarget,
  FiClock,
  FiDroplet,
  FiAlertTriangle,
  FiInfo
} from 'react-icons/fi'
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

  // Timer
  useEffect(() => {
    let timer
    if (isSpraying && timeRemaining > 0) {
      timer = setInterval(() => setTimeRemaining(prev => prev - 1), 1000)
    } else if (isSpraying && timeRemaining === 0) {
      completeSprayOperation()
    }
    return () => clearInterval(timer)
  }, [isSpraying, timeRemaining])

  const handleStartSpray = () => {
    if (state.tankLevel < 10) {
      toast.error('Tank level too low!')
      return
    }
    setShowConfirmModal(true)
  }

  const confirmSprayStart = () => {
    setIsSpraying(true)
    setTimeRemaining(spraySettings.duration)
    setShowConfirmModal(false)
    toast.success('Spraying started 🚀')
  }

  const completeSprayOperation = () => {
    setIsSpraying(false)
    dispatch({
      type: actionTypes.UPDATE_TANK_LEVEL,
      payload: Math.max(0, state.tankLevel - calculateSprayUsage())
    })
    toast.success('Spraying completed ✅')
  }

  const handleStopSpray = () => {
    setIsSpraying(false)
    setTimeRemaining(0)
    toast('Spraying stopped ⏹️')
  }

  const handleSettingsChange = (key, value) =>
    setSpraySettings(prev => ({ ...prev, [key]: value }))

  const calculateSprayUsage = () => {
    const rates = { low: 2, medium: 4, high: 6 }
    const rate = rates[spraySettings.intensity] || 4
    return (rate * spraySettings.duration) / 60
  }

  // UI
  return (
    <div className="space-y-6 text-gray-900 dark:text-gray-100">
      {/* Tank + Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm">Tank Level</p>
              <p className="text-2xl font-bold">{state.tankLevel} L</p>
              <p className="text-xs opacity-75">
                {state.tankLevel < 10 ? 'Low - refill soon' : 'Enough for spray'}
              </p>
            </div>
            <FiDroplet className="h-6 w-6 text-blue-500" />
          </div>
        </div>

        <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm">Estimated Use</p>
              <p className="text-2xl font-bold">
                {calculateSprayUsage().toFixed(1)} L
              </p>
              <p className="text-xs opacity-75">Based on settings</p>
            </div>
            <FiInfo className="h-6 w-6 text-green-500" />
          </div>
        </div>

        <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm">Auto Spray</p>
              <p className="text-2xl font-bold">
                {state.settings.autoSpray ? 'On' : 'Off'}
              </p>
              <p className="text-xs opacity-75">
                {state.settings.autoSpray ? 'Auto mode' : 'Manual only'}
              </p>
            </div>
            <FiSettings className="h-6 w-6 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700">
        <h3 className="font-medium mb-4">Spray Controls</h3>

        {/* Start/Stop */}
        <div className="flex justify-center mb-6">
          {!isSpraying ? (
            <button
              onClick={handleStartSpray}
              disabled={state.tankLevel < 10}
              className="px-6 py-3 rounded-xl bg-green-600 text-white flex items-center gap-2 disabled:opacity-50"
            >
              <FiPlay /> Start Spray
            </button>
          ) : (
            <button
              onClick={handleStopSpray}
              className="px-6 py-3 rounded-xl bg-red-600 text-white flex items-center gap-2"
            >
              <FiPause /> Stop Spray
            </button>
          )}
        </div>

        {/* Progress */}
        {isSpraying && (
          <div>
            <p className="text-center mb-2">
              Spraying... {timeRemaining}s left
            </p>
            <div className="w-full bg-gray-300 dark:bg-gray-600 h-2 rounded-full">
              <div
                className="h-2 rounded-full bg-green-500"
                style={{
                  width: `${(timeRemaining / spraySettings.duration) * 100}%`
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Settings (simplified) */}
      <div className="p-4 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700">
        <h3 className="font-medium mb-4 flex items-center gap-2">
          <FiSettings /> Spray Settings
        </h3>

        {/* Duration */}
        <div className="mb-4">
          <label className="text-sm">Duration: {spraySettings.duration}s</label>
          <input
            type="range"
            min="5"
            max="60"
            step="5"
            value={spraySettings.duration}
            onChange={e =>
              handleSettingsChange('duration', parseInt(e.target.value))
            }
            className="w-full"
          />
        </div>

        {/* Intensity */}
        <div className="mb-4">
          <label className="text-sm">Intensity</label>
          <select
            value={spraySettings.intensity}
            onChange={e => handleSettingsChange('intensity', e.target.value)}
            className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
          >
            <option value="low">Low (2L/min)</option>
            <option value="medium">Medium (4L/min)</option>
            <option value="high">High (6L/min)</option>
          </select>
        </div>

        {/* Coverage */}
        <div className="mb-4">
          <label className="text-sm">Spray Area</label>
          <select
            value={spraySettings.coverage}
            onChange={e => handleSettingsChange('coverage', e.target.value)}
            className="w-full p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
          >
            <option value="targeted">Targeted</option>
            <option value="area">Partial Area</option>
            <option value="full">Full Field</option>
          </select>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl max-w-sm w-full">
            <h3 className="font-medium mb-3">Confirm Spray</h3>
            <p className="text-sm mb-4">
              Duration: {spraySettings.duration}s <br />
              Usage: {calculateSprayUsage().toFixed(1)}L
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmSprayStart}
                className="px-4 py-2 rounded-lg bg-green-600 text-white"
              >
                Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SprayControls
