import React, { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import TankIndicator from '../components/pesticide/TankIndicator'
import SprayControls from '../components/pesticide/SprayControls'
import PesticideInventory from '../components/pesticide/PesticideInventory'
import SprayHistory from '../components/pesticide/SprayHistory'
import EmergencyStopButton from '../components/pesticide/EmergencyStopButton'
import toast from 'react-hot-toast'
import {
  FiDroplet,
  FiSettings,
  FiPackage,
  FiClock,
  FiAlertTriangle,
  FiRefreshCw,
  FiPlus
} from 'react-icons/fi'

function Pesticide() {
  const { state, actions } = useApp()
  const [activeTab, setActiveTab] = useState('tank')

  const tabs = [
    { id: 'tank', name: 'Tank Status', icon: FiDroplet },
    { id: 'controls', name: 'Spray Controls', icon: FiSettings },
    { id: 'inventory', name: 'Inventory', icon: FiPackage },
    { id: 'history', name: 'Spray History', icon: FiClock }
  ]

  // --- Handlers for sidebar actions ---
  const handleResetSystem = () => {
    if (!window.confirm('Reset system to default state?')) return
    actions.resetSystem()
    actions.addNotification({ type: 'info', message: 'System has been reset.' })
    toast.success('✅ System reset successfully!')
  }

  const handleManualRefill = () => {
    actions.refillTank()
    actions.addNotification({ type: 'info', message: 'Tank manually refilled.' })
    toast.success('💧 Tank manually refilled!')
  }

  return (
    <div className="space-y-6 min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Page Header */}
      <div className="px-6 pt-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Pesticide Management
        </h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">
          Monitor tank levels, control spraying, and manage pesticide inventory
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="px-6">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const IconComponent = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center
                    ${isActive 
                      ? 'border-primary-500 text-primary-600 dark:text-primary-400' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-400'}
                  `}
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
          {activeTab === 'tank' && <TankIndicator />}
          {activeTab === 'controls' && <SprayControls />}
          {activeTab === 'inventory' && <PesticideInventory />}
          {activeTab === 'history' && <SprayHistory />}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick Status */}
          <div className="rounded-xl shadow-lg p-6 bg-white dark:bg-gray-800">
            <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Quick Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Tank Level</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">{state.tankLevel}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Auto Spray</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full
                  ${state.settings.autoSpray 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}
                `}>
                  {state.settings.autoSpray ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Last Spray</span>
                <span className="text-sm text-gray-900 dark:text-gray-300">2 hours ago</span>
              </div>
            </div>
          </div>

          {/* Emergency Controls */}
          <div className="rounded-xl shadow-lg p-6 bg-white dark:bg-gray-800">
            <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">Emergency Controls</h3>
            <div className="space-y-3">
              <EmergencyStopButton />
              <button
                onClick={handleResetSystem}
                className="w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white"
              >
                <FiRefreshCw className="mr-2 h-5 w-5" />
                System Reset
              </button>
              <button
                onClick={handleManualRefill}
                className="w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white"
              >
                <FiPlus className="mr-2 h-5 w-5" />
                Manual Refill
              </button>
            </div>
          </div>

          {/* System Alerts */}
          <div className="rounded-xl shadow-lg p-6 bg-white dark:bg-gray-800">
            <h3 className="text-lg font-medium mb-4 text-gray-900 dark:text-white">System Alerts</h3>
            <div className="space-y-3">
              {state.tankLevel < 20 && (
                <div className="p-3 rounded-lg bg-yellow-50 border border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-800">
                  <p className="text-sm flex items-center text-yellow-800 dark:text-yellow-400">
                    <FiAlertTriangle className="mr-2 h-4 w-4" />
                    Tank level is low ({state.tankLevel}%)
                  </p>
                </div>
              )}
              {state.systemStatus !== 'online' && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 dark:bg-red-900/30 dark:border-red-800">
                  <p className="text-sm flex items-center text-red-800 dark:text-red-400">
                    <FiAlertTriangle className="mr-2 h-4 w-4" />
                    System is offline ({state.systemStatus})
                  </p>
                </div>
              )}
              {state.tankLevel >= 20 && state.systemStatus === 'online' && (
                <div className="p-3 rounded-lg bg-green-50 border border-green-200 dark:bg-green-900/30 dark:border-green-800">
                  <p className="text-sm flex items-center text-green-800 dark:text-green-400">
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
  )
}

export default Pesticide
