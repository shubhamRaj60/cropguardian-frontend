import React, { useState } from 'react'
import { 
  FiPlay, 
  FiSquare, 
  FiSettings, 
  FiAlertTriangle, 
  FiInfo,
  FiHelpCircle,
  FiCheck,
  FiX
} from 'react-icons/fi'
import { useApp } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

function QuickActions() {
  const { state, dispatch, actionTypes } = useApp()
  const [showConfirmStop, setShowConfirmStop] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  const handleManualSpray = () => {
    if (state.tankLevel < 10) {
      toast.error('Tank level too low for spraying. Please refill tank.')
      return
    }
    
    toast.success('Manual spray initiated in Field A')
    dispatch({
      type: actionTypes.UPDATE_TANK_LEVEL,
      payload: Math.max(0, state.tankLevel - 5)
    })
    
    // Add a notification about the spray
    dispatch({
      type: actionTypes.ADD_NOTIFICATION,
      payload: {
        type: 'spray',
        message: 'Manual spray initiated in Field A',
        severity: 'info'
      }
    })
  }

  const handleEmergencyStop = () => {
    if (!showConfirmStop) {
      setShowConfirmStop(true)
      return
    }
    
    toast.error('Emergency stop activated. All systems halted.')
    dispatch({
      type: actionTypes.UPDATE_SYSTEM_STATUS,
      payload: { status: 'offline' }
    })
    
    // Add a critical notification
    dispatch({
      type: actionTypes.ADD_NOTIFICATION,
      payload: {
        type: 'emergency',
        message: 'EMERGENCY STOP: All systems halted',
        severity: 'critical'
      }
    })
    
    setShowConfirmStop(false)
  }

  const cancelEmergencyStop = () => {
    setShowConfirmStop(false)
    toast('Emergency stop cancelled', { icon: '✅' })
  }

  const handleSystemReset = () => {
    toast.success('System reset initiated. Returning to normal operation.')
    dispatch({
      type: actionTypes.UPDATE_SYSTEM_STATUS,
      payload: { status: 'online' }
    })
    
    // Add a system notification
    dispatch({
      type: actionTypes.ADD_NOTIFICATION,
      payload: {
        type: 'system',
        message: 'System reset completed successfully',
        severity: 'info'
      }
    })
  }

  const handleTestDetection = () => {
    const diseases = [
      { name: 'Leaf Blight', severity: 'high' },
      { name: 'Powdery Mildew', severity: 'medium' },
      { name: 'Rust', severity: 'medium' },
      { name: 'Anthracnose', severity: 'high' },
      { name: 'Leaf Spot', severity: 'low' }
    ]
    
    const randomDisease = diseases[Math.floor(Math.random() * diseases.length)]
    const confidence = (0.7 + Math.random() * 0.3).toFixed(2)
    const fields = ['Field A', 'Field B', 'Field C', 'Greenhouse 1']
    const randomField = fields[Math.floor(Math.random() * fields.length)]
    
    const newDetection = {
      id: Date.now(),
      disease: randomDisease.name,
      confidence: confidence,
      severity: randomDisease.severity,
      timestamp: new Date().toISOString(),
      location: `${randomField} - Section ${Math.floor(Math.random() * 5) + 1}`,
      image: null,
      actionTaken: 'pending'
    }
    
    dispatch({
      type: actionTypes.ADD_DETECTION,
      payload: newDetection
    })
    
    toast.success(`Test detection: ${randomDisease.name} in ${randomField}`)
    
    // Add a notification about the detection
    dispatch({
      type: actionTypes.ADD_NOTIFICATION,
      payload: {
        type: 'detection',
        message: `Test: ${randomDisease.name} detected in ${randomField}`,
        severity: randomDisease.severity
      }
    })
  }

  const actions = [
    {
      id: 'manual-spray',
      name: 'Manual Spray',
      description: 'Initiate a manual spray in the selected field',
      icon: FiPlay,
      onClick: handleManualSpray,
      color: 'bg-blue-600 hover:bg-blue-700',
      disabled: state.tankLevel < 10 || state.systemStatus !== 'online',
      status: state.tankLevel < 10 ? 'Tank level too low' : 'Ready to spray'
    },
    {
      id: 'emergency-stop',
      name: showConfirmStop ? 'Confirm Stop' : 'Emergency Stop',
      description: 'Immediately halt all system operations',
      icon: showConfirmStop ? FiAlertTriangle : FiSquare,
      onClick: handleEmergencyStop,
      color: showConfirmStop ? 'bg-red-700 hover:bg-red-800' : 'bg-red-600 hover:bg-red-700',
      disabled: state.systemStatus !== 'online',
      status: 'Halts all operations immediately'
    },
    {
      id: 'system-reset',
      name: 'System Reset',
      description: 'Reset the system to normal operation',
      icon: FiSettings,
      onClick: handleSystemReset,
      color: 'bg-gray-600 hover:bg-gray-700',
      disabled: state.systemStatus === 'online',
      status: 'Restarts all systems'
    },
    {
      id: 'test-detection',
      name: 'Test Detection',
      description: 'Simulate a disease detection for testing',
      icon: FiAlertTriangle,
      onClick: handleTestDetection,
      color: 'bg-purple-600 hover:bg-purple-700',
      disabled: false,
      status: 'Simulates a disease detection'
    }
  ]

  return (
    <div className="card relative">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
        <button
          onClick={() => setShowHelp(!showHelp)}
          className="p-1 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Show help"
        >
          <FiHelpCircle className="h-5 w-5 text-gray-500" />
        </button>
      </div>
      
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200"
          >
            <p className="text-sm text-blue-800">
              <strong>Quick Actions Guide:</strong> Use these buttons to control the system manually. 
              Emergency stop will halt all operations. Manual spray requires sufficient tank level.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showConfirmStop && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200"
          >
            <div className="flex items-start">
              <FiAlertTriangle className="h-5 w-5 text-red-600 mt-0.5 mr-2 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">Confirm Emergency Stop</p>
                <p className="text-sm text-red-700 mt-1">
                  This will immediately halt all operations. Are you sure?
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleEmergencyStop}
                    className="px-3 py-1 bg-red-600 text-white text-sm font-medium rounded-md flex items-center"
                  >
                    <FiCheck className="h-4 w-4 mr-1" />
                    Confirm
                  </button>
                  <button
                    onClick={cancelEmergencyStop}
                    className="px-3 py-1 bg-gray-500 text-white text-sm font-medium rounded-md flex items-center"
                  >
                    <FiX className="h-4 w-4 mr-1" />
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon
          return (
            <motion.button
              key={action.id}
              onClick={action.onClick}
              disabled={action.disabled}
              className={`${action.color} text-white p-3 rounded-lg flex flex-col items-center space-y-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative`}
              whileHover={{ scale: action.disabled ? 1 : 1.02 }}
              whileTap={{ scale: action.disabled ? 1 : 0.98 }}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium text-center">{action.name}</span>
              
              {/* Status indicator tooltip */}
              <div className="absolute -top-2 -right-2">
                <div className="relative group">
                  <FiInfo className="h-4 w-4 text-white opacity-70" />
                  <div className="absolute hidden group-hover:block right-0 bottom-full mb-2 w-48 p-2 bg-gray-800 text-white text-xs rounded-lg shadow-lg z-10">
                    {action.description}
                    <div className="mt-1 text-gray-300">{action.status}</div>
                    <div className="absolute top-full right-2 -mt-1 w-0 h-0 border-l-4 border-r-4 border-b-4 border-b-gray-800 border-transparent"></div>
                  </div>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-600">
            <strong>System Status:</strong> {state.systemStatus.toUpperCase()}
          </p>
          <div className="flex items-center">
            <div className={`h-2 w-2 rounded-full mr-1 ${
              state.systemStatus === 'online' ? 'bg-green-500' : 'bg-red-500'
            }`}></div>
            <span className="text-xs text-gray-500">
              Tank: {state.tankLevel}%
            </span>
          </div>
        </div>
        
        {state.tankLevel < 20 && (
          <div className="mt-2 flex items-start">
            <FiAlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 mr-1 flex-shrink-0" />
            <p className="text-xs text-amber-700">
              <strong>Low Tank:</strong> Please refill soon for uninterrupted operation
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default QuickActions