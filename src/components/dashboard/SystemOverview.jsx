import React, { useState } from 'react'
import { FiActivity, FiWifi, FiWifiOff, FiCamera, FiCpu, FiAlertTriangle, FiCheckCircle, FiInfo, FiRefreshCw, FiClock, FiTarget } from 'react-icons/fi'

function SystemOverview() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  
  // Sample system state data
  const [state, setState] = useState({
    systemStatus: 'online',
    cameraStatus: 'online',
    espStatus: 'warning',
    analytics: {
      uptime: 99.8,
      accuracy: 94.5,
      responseTime: 120
    }
  });

  const systemComponents = [
    {
      id: 1,
      name: 'Main System',
      status: state.systemStatus,
      icon: FiActivity,
      description: 'Core processing unit',
      details: 'Handles all data processing and analysis'
    },
    {
      id: 2,
      name: 'Camera Module',
      status: state.cameraStatus,
      icon: FiCamera,
      description: 'Disease detection camera',
      details: 'Captures plant images for disease analysis'
    },
    {
      id: 3,
      name: 'ESP32 Controller',
      status: state.espStatus,
      icon: FiCpu,
      description: 'Microcontroller unit',
      details: 'Controls sensors and device operations'
    },
    {
      id: 4,
      name: 'Network Connection',
      status: 'online',
      icon: FiWifi,
      description: 'Internet connectivity',
      details: 'Connects system to cloud services'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', icon: 'text-green-600' }
      case 'warning':
        return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200', icon: 'text-yellow-600' }
      case 'offline':
        return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', icon: 'text-red-600' }
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200', icon: 'text-gray-600' }
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online':
        return <FiCheckCircle className="h-5 w-5" />
      case 'warning':
        return <FiAlertTriangle className="h-5 w-5" />
      case 'offline':
        return <FiWifiOff className="h-5 w-5" />
      default:
        return <FiInfo className="h-5 w-5" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'online':
        return 'Working properly'
      case 'warning':
        return 'Needs attention'
      case 'offline':
        return 'Not working'
      default:
        return 'Status unknown'
    }
  }

  const handleRefresh = () => {
    // Simulate data refresh
    setLastUpdated(new Date());
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">System Health</h2>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <button 
          onClick={handleRefresh}
          className="mt-3 sm:mt-0 flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          <FiRefreshCw className="h-4 w-4 mr-1" />
          Refresh status
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
          <div className="text-2xl font-bold text-green-700">3</div>
          <div className="text-sm text-green-600">Systems normal</div>
        </div>
        <div className="bg-yellow-50 rounded-xl p-4 text-center border border-yellow-200">
          <div className="text-2xl font-bold text-yellow-700">1</div>
          <div className="text-sm text-yellow-600">Needs attention</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-200">
          <div className="text-2xl font-bold text-gray-700">0</div>
          <div className="text-sm text-gray-600">Not working</div>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
          <div className="text-2xl font-bold text-blue-700">100%</div>
          <div className="text-sm text-blue-600">Connected</div>
        </div>
      </div>

      {/* System Components */}
      <h3 className="text-lg font-medium text-gray-900 mb-4">System Components</h3>
      
      <div className="space-y-4 mb-8">
        {systemComponents.map((component) => {
          const colors = getStatusColor(component.status)
          
          return (
            <div key={component.id} className={`p-4 rounded-xl border ${colors.border} ${colors.bg} transition-all hover:shadow-sm`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg bg-white border ${colors.border}`}>
                    <component.icon className={`h-6 w-6 ${colors.icon}`} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{component.name}</p>
                    <p className="text-sm text-gray-600">{component.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{component.details}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(component.status)}
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${colors.text} ${colors.bg}`}>
                      {getStatusText(component.status)}
                    </span>
                  </div>
                  {component.status === 'warning' && (
                    <button className="text-xs text-blue-600 hover:text-blue-800 mt-2 font-medium">
                      View details &rarr;
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* System Metrics */}
      <div className="pt-6 border-t border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Performance Metrics</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between mb-3">
              <FiClock className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                Uptime
              </span>
            </div>
            <p className="text-3xl font-bold text-blue-700">{state.analytics.uptime}%</p>
            <p className="text-sm text-blue-600 mt-1">System availability</p>
            <div className="w-full bg-blue-200 rounded-full h-2 mt-3">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${state.analytics.uptime}%` }}
              ></div>
            </div>
          </div>
          
          <div className="bg-green-50 p-5 rounded-xl border border-green-200">
            <div className="flex items-center justify-between mb-3">
              <FiTarget className="h-5 w-5 text-green-600" />
              <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                Accuracy
              </span>
            </div>
            <p className="text-3xl font-bold text-green-700">{state.analytics.accuracy}%</p>
            <p className="text-sm text-green-600 mt-1">Detection precision</p>
            <div className="w-full bg-green-200 rounded-full h-2 mt-3">
              <div 
                className="bg-green-600 h-2 rounded-full" 
                style={{ width: `${state.analytics.accuracy}%` }}
              ></div>
            </div>
          </div>
          
          <div className="bg-purple-50 p-5 rounded-xl border border-purple-200">
            <div className="flex items-center justify-between mb-3">
              <FiActivity className="h-5 w-5 text-purple-600" />
              <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                Speed
              </span>
            </div>
            <p className="text-3xl font-bold text-purple-700">{state.analytics.responseTime}ms</p>
            <p className="text-sm text-purple-600 mt-1">Response time</p>
            <div className="w-full bg-purple-200 rounded-full h-2 mt-3">
              <div 
                className="bg-purple-600 h-2 rounded-full" 
                style={{ width: `${100 - (state.analytics.responseTime / 200 * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <div className="flex items-start">
          <FiInfo className="h-5 w-5 text-gray-500 mt-0.5 mr-3" />
          <div>
            <p className="font-medium text-gray-900">Need help with your system?</p>
            <p className="text-sm text-gray-600 mt-1">
              If any component shows "Needs attention" or "Not working", 
              try restarting the system or contact support for assistance.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SystemOverview