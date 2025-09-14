import React, { useState } from 'react'
import { FiSave, FiRefreshCw, FiWifi, FiCamera, FiCpu, FiBell } from 'react-icons/fi'
import { useApp } from '../context/AppContext.jsx'
import toast from 'react-hot-toast'

function Settings() {
  const { state, dispatch, actionTypes } = useApp()
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    ...state.settings,
    camera: {
      resolution: '640x480',
      fps: 30,
      quality: 'medium'
    },
    network: {
      wifiSSID: 'FarmNetwork',
      wifiPassword: '••••••••',
      ipAddress: '192.168.1.100'
    },
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  })

  const tabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'camera', name: 'Camera', icon: '📹' },
    { id: 'network', name: 'Network', icon: '🌐' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'system', name: 'System', icon: '💻' }
  ]

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
  }

  const handleSaveSettings = () => {
    dispatch({
      type: actionTypes.UPDATE_SETTINGS,
      payload: settings
    })
    toast.success('Settings saved successfully')
  }

  const handleResetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        autoSpray: true,
        detectionThreshold: 0.7,
        sprayDuration: 5,
        alertEnabled: true,
        camera: {
          resolution: '640x480',
          fps: 30,
          quality: 'medium'
        },
        network: {
          wifiSSID: 'FarmNetwork',
          wifiPassword: '••••••••',
          ipAddress: '192.168.1.100'
        },
        notifications: {
          email: true,
          sms: false,
          push: true
        }
      })
      toast.success('Settings reset to default')
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure system parameters and device settings
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2">
          {activeTab === 'general' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-6">General Settings</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Automatic Spraying</p>
                    <p className="text-sm text-gray-500">Enable automatic pesticide spraying when diseases are detected</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('general', 'autoSpray', !settings.autoSpray)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.autoSpray ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.autoSpray ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div>
                  <label htmlFor="detectionThreshold" className="block text-sm font-medium text-gray-700 mb-2">
                    Detection Threshold
                  </label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      id="detectionThreshold"
                      name="detectionThreshold"
                      min="0.5"
                      max="0.95"
                      step="0.05"
                      value={settings.detectionThreshold}
                      onChange={(e) => handleSettingChange('general', 'detectionThreshold', parseFloat(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-sm font-medium text-gray-900 w-12">
                      {Math.round(settings.detectionThreshold * 100)}%
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Minimum confidence level required for automatic spraying
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Spray Duration (seconds)
                  </label>
                  <input
                    type="number"
                    id="sprayDuration"
                    name="sprayDuration"
                    min="1"
                    max="30"
                    value={settings.sprayDuration}
                    onChange={(e) => handleSettingChange('general', 'sprayDuration', parseInt(e.target.value))}
                    className="input-field w-32"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Alert Notifications</p>
                    <p className="text-sm text-gray-500">Enable system alerts and notifications</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('general', 'alertEnabled', !settings.alertEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.alertEnabled ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.alertEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'camera' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Camera Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="resolution" className="block text-sm font-medium text-gray-700 mb-2">
                    Resolution
                  </label>
                  <select
                    id="resolution"
                    name="resolution"
                    value={settings.camera.resolution}
                    onChange={(e) => handleSettingChange('camera', 'resolution', e.target.value)}
                    className="input-field"
                  >
                    <option value="320x240">320x240 (QVGA)</option>
                    <option value="640x480">640x480 (VGA)</option>
                    <option value="1280x720">1280x720 (HD)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="frameRate" className="block text-sm font-medium text-gray-700 mb-2">
                    Frame Rate (FPS)
                  </label>
                  <select
                    id="frameRate"
                    name="frameRate"
                    value={settings.camera.fps}
                    onChange={(e) => handleSettingChange('camera', 'fps', parseInt(e.target.value))}
                    className="input-field"
                  >
                    <option value={15}>15 FPS</option>
                    <option value={30}>30 FPS</option>
                    <option value={60}>60 FPS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image Quality
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['low', 'medium', 'high'].map(quality => (
                      <button
                        key={quality}
                        onClick={() => handleSettingChange('camera', 'quality', quality)}
                        className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                          settings.camera.quality === quality
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {quality.charAt(0).toUpperCase() + quality.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'network' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Network Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="wifiSSID" className="block text-sm font-medium text-gray-700 mb-2">
                    WiFi SSID
                  </label>
                  <input
                    type="text"
                    id="wifiSSID"
                    name="wifiSSID"
                    value={settings.network.wifiSSID}
                    onChange={(e) => handleSettingChange('network', 'wifiSSID', e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="wifiPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    WiFi Password
                  </label>
                  <input
                    type="password"
                    id="wifiPassword"
                    name="wifiPassword"
                    value={settings.network.wifiPassword}
                    onChange={(e) => handleSettingChange('network', 'wifiPassword', e.target.value)}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    IP Address
                  </label>
                  <input
                    type="text"
                    value={settings.network.ipAddress}
                    onChange={(e) => handleSettingChange('network', 'ipAddress', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Notification Settings</h3>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive alerts via email</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('notifications', 'email', !settings.notifications.email)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.notifications.email ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.notifications.email ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">SMS Notifications</p>
                    <p className="text-sm text-gray-500">Receive alerts via SMS</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('notifications', 'sms', !settings.notifications.sms)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.notifications.sms ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.notifications.sms ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Push Notifications</p>
                    <p className="text-sm text-gray-500">Receive browser notifications</p>
                  </div>
                  <button
                    onClick={() => handleSettingChange('notifications', 'push', !settings.notifications.push)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.notifications.push ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.notifications.push ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-6">System Information</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">System Version</span>
                  <span className="text-sm text-gray-900">v1.0.0</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Last Update</span>
                  <span className="text-sm text-gray-900">2024-01-15</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Uptime</span>
                  <span className="text-sm text-gray-900">7 days, 12 hours</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Storage Used</span>
                  <span className="text-sm text-gray-900">2.3 GB / 16 GB</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Action Buttons */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handleSaveSettings}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <FiSave className="h-4 w-4" />
                  <span>Save Settings</span>
                </button>
                
                <button
                  onClick={handleResetSettings}
                  className="w-full btn-secondary flex items-center justify-center space-x-2"
                >
                  <FiRefreshCw className="h-4 w-4" />
                  <span>Reset to Default</span>
                </button>
              </div>
            </div>

            {/* Device Status */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Device Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FiWifi className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Network</span>
                  </div>
                  <span className="status-online">Connected</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FiCamera className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">Camera</span>
                  </div>
                  <span className="status-online">Online</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FiCpu className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">ESP32</span>
                  </div>
                  <span className="status-online">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
