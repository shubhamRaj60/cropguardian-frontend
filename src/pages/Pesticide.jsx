import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import TankIndicator from '../components/pesticide/TankIndicator'
import SprayControls from '../components/pesticide/SprayControls'
import PesticideInventory from '../components/pesticide/PesticideInventory'
import SprayHistory from '../components/pesticide/SprayHistory'
import { FiDroplet, FiSettings, FiPackage, FiClock, FiAlertTriangle, FiRefreshCw, FiPlus } from 'react-icons/fi'

function Pesticide() {
  const { state, darkMode } = useApp() // Assuming AppContext provides darkMode
  const [activeTab, setActiveTab] = useState('tank')

  const tabs = [
    { id: 'tank', name: 'Tank Status', icon: FiDroplet },
    { id: 'controls', name: 'Spray Controls', icon: FiSettings },
    { id: 'inventory', name: 'Inventory', icon: FiPackage },
    { id: 'history', name: 'Spray History', icon: FiClock }
  ]

  return (
    <div className={`space-y-6 min-h-screen ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Page Header */}
      <div className="px-6 pt-6">
        <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Pesticide Management</h1>
        <p className={`mt-2 text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Monitor tank levels, control spraying, and manage pesticide inventory
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="px-6">
        <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === tab.id
                      ? darkMode 
                        ? 'border-primary-500 text-primary-400' 
                        : 'border-primary-500 text-primary-600'
                      : darkMode
                        ? 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-400'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mr-2" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 px-6 pb-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {activeTab === 'tank' && <TankIndicator darkMode={darkMode} />}
          {activeTab === 'controls' && <SprayControls darkMode={darkMode} />}
          {activeTab === 'inventory' && <PesticideInventory darkMode={darkMode} />}
          {activeTab === 'history' && <SprayHistory darkMode={darkMode} />}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Quick Status */}
            <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quick Status</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Tank Level</span>
                  <span className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{state.tankLevel}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Auto Spray</span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    state.settings.autoSpray 
                      ? darkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-800' 
                      : darkMode ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-800'
                  }`}>
                    {state.settings.autoSpray ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Last Spray</span>
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>2 hours ago</span>
                </div>
              </div>
            </div>

            {/* Emergency Controls */}
            <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Emergency Controls</h3>
              <div className="space-y-3">
                <button className={`w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium ${
                  darkMode 
                    ? 'bg-red-700 hover:bg-red-600 text-white' 
                    : 'bg-red-600 hover:bg-red-700 text-white'
                }`}>
                  <FiAlertTriangle className="mr-2 h-5 w-5" />
                  Emergency Stop
                </button>
                <button className={`w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium ${
                  darkMode 
                    ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                    : 'bg-gray-300 hover:bg-gray-400 text-gray-800'
                }`}>
                  <FiRefreshCw className="mr-2 h-5 w-5" />
                  System Reset
                </button>
                <button className={`w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium ${
                  darkMode 
                    ? 'bg-primary-700 hover:bg-primary-600 text-white' 
                    : 'bg-primary-600 hover:bg-primary-700 text-white'
                }`}>
                  <FiPlus className="mr-2 h-5 w-5" />
                  Manual Refill
                </button>
              </div>
            </div>

            {/* System Alerts */}
            <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>System Alerts</h3>
              <div className="space-y-3">
                {state.tankLevel < 20 && (
                  <div className={`p-3 rounded-lg ${
                    darkMode 
                      ? 'bg-yellow-900/30 border border-yellow-800' 
                      : 'bg-yellow-50 border border-yellow-200'
                  }`}>
                    <p className={`text-sm flex items-center ${darkMode ? 'text-yellow-400' : 'text-yellow-800'}`}>
                      <FiAlertTriangle className="mr-2 h-4 w-4" />
                      Tank level is low ({state.tankLevel}%)
                    </p>
                  </div>
                )}
                {state.systemStatus !== 'online' && (
                  <div className={`p-3 rounded-lg ${
                    darkMode 
                      ? 'bg-red-900/30 border border-red-800' 
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    <p className={`text-sm flex items-center ${darkMode ? 'text-red-400' : 'text-red-800'}`}>
                      <FiAlertTriangle className="mr-2 h-4 w-4" />
                      System is offline
                    </p>
                  </div>
                )}
                {state.tankLevel > 20 && state.systemStatus === 'online' && (
                  <div className={`p-3 rounded-lg ${
                    darkMode 
                      ? 'bg-green-900/30 border border-green-800' 
                      : 'bg-green-50 border border-green-200'
                  }`}>
                    <p className={`text-sm flex items-center ${darkMode ? 'text-green-400' : 'text-green-800'}`}>
                      <FiSettings className="mr-2 h-4 w-4" />
                      All systems operational
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pesticide