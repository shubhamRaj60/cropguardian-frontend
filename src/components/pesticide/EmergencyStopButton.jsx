import React from 'react'
import { useApp } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'
import { FiAlertTriangle } from 'react-icons/fi'

export default function EmergencyStopButton() {
  const { actions } = useApp()

  const handleEmergency = () => {
    console.log('[DEBUG] EmergencyStop button clicked')
    if (!window.confirm('Are you sure? Activate Emergency Stop.')) return

    actions.emergencyStop()
    actions.addNotification({ type: 'emergency', message: 'Emergency Stop pressed from UI' })
    toast.error('🚨 Emergency Stop activated!')
  }

  return (
    <button
      onClick={handleEmergency}
      className="w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600 text-white"
    >
      <FiAlertTriangle className="mr-2 h-5 w-5" />
      Emergency Stop
    </button>
  )
}
