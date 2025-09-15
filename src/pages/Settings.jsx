import React, { useState } from 'react';
import { FiSave, FiRefreshCw, FiWifi, FiCamera, FiCpu } from 'react-icons/fi';
import { useApp } from '../context/AppContext.jsx';
import toast from 'react-hot-toast';

function Settings() {
  const { state, dispatch, actionTypes } = useApp();
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    autoSpray: true,
    detectionThreshold: 0.7,
    sprayDuration: 5,
    alertEnabled: true,
    camera: { resolution: '640x480', fps: 30, quality: 'medium' },
    network: { wifiSSID: 'FarmNetwork', wifiPassword: '••••••••', ipAddress: '192.168.1.100' },
    notifications: { email: true, sms: false, push: true }
  });

  const tabs = [
    { id: 'general', name: 'General', icon: '⚙️' },
    { id: 'camera', name: 'Camera', icon: '📹' },
    { id: 'network', name: 'Network', icon: '🌐' },
    { id: 'notifications', name: 'Notifications', icon: '🔔' },
    { id: 'system', name: 'System', icon: '💻' }
  ];

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: { ...prev[category], [key]: value }
    }));
  };

  const handleSaveSettings = () => {
    dispatch({ type: actionTypes.UPDATE_SETTINGS, payload: settings });
    toast.success('✅ Settings saved successfully');
  };

  const handleResetSettings = () => {
    if (window.confirm('Reset all settings to default?')) {
      setSettings({
        autoSpray: true,
        detectionThreshold: 0.7,
        sprayDuration: 5,
        alertEnabled: true,
        camera: { resolution: '640x480', fps: 30, quality: 'medium' },
        network: { wifiSSID: 'FarmNetwork', wifiPassword: '••••••••', ipAddress: '192.168.1.100' },
        notifications: { email: true, sms: false, push: true }
      });
      toast.success('🔄 Settings reset to default');
    }
  };

  return (
    <div className="space-y-8 p-4 md:p-8">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">Configure your device and system parameters easily.</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex space-x-6 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-2 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-green-500 text-green-600 dark:text-green-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300 dark:hover:text-gray-200'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">

          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">General Settings</h3>

              {/* AutoSpray */}
              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Automatic Spraying</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Enable automatic pesticide spraying</p>
                </div>
                <button
                  onClick={() => handleSettingChange('general', 'autoSpray', !settings.autoSpray)}
                  className={`w-12 h-6 rounded-full flex items-center transition ${settings.autoSpray ? 'bg-green-500' : 'bg-gray-300'}`}
                >
                  <span className={`h-5 w-5 bg-white rounded-full shadow transform transition ${settings.autoSpray ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              {/* Detection Threshold */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Detection Threshold</label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="0.5"
                    max="0.95"
                    step="0.05"
                    value={settings.detectionThreshold}
                    onChange={e => handleSettingChange('general', 'detectionThreshold', parseFloat(e.target.value))}
                    className="flex-1 accent-green-500"
                  />
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{Math.round(settings.detectionThreshold * 100)}%</span>
                </div>
              </div>
            </div>
          )}

          {/* Camera Tab */}
          {activeTab === 'camera' && (
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Camera Settings</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Resolution</label>
                  <select
                    value={settings.camera.resolution}
                    onChange={e => handleSettingChange('camera', 'resolution', e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  >
                    <option>640x480</option>
                    <option>1280x720</option>
                    <option>1920x1080</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">FPS</label>
                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={settings.camera.fps}
                    onChange={e => handleSettingChange('camera', 'fps', parseInt(e.target.value))}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Quality</label>
                  <select
                    value={settings.camera.quality}
                    onChange={e => handleSettingChange('camera', 'quality', e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  >
                    <option>low</option>
                    <option>medium</option>
                    <option>high</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Network Tab */}
          {activeTab === 'network' && (
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Network Settings</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">WiFi SSID</label>
                  <input
                    type="text"
                    value={settings.network.wifiSSID}
                    onChange={e => handleSettingChange('network', 'wifiSSID', e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">WiFi Password</label>
                  <input
                    type="password"
                    value={settings.network.wifiPassword}
                    onChange={e => handleSettingChange('network', 'wifiPassword', e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">IP Address</label>
                  <input
                    type="text"
                    value={settings.network.ipAddress}
                    onChange={e => handleSettingChange('network', 'ipAddress', e.target.value)}
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Notifications</h3>
              {['email', 'sms', 'push'].map(type => (
                <div key={type} className="flex items-center justify-between py-2">
                  <span className="capitalize text-gray-900 dark:text-gray-100">{type}</span>
                  <button
                    onClick={() => handleSettingChange('notifications', type, !settings.notifications[type])}
                    className={`w-12 h-6 rounded-full flex items-center transition ${settings.notifications[type] ? 'bg-green-500' : 'bg-gray-300'}`}
                  >
                    <span
                      className={`h-5 w-5 bg-white rounded-full shadow transform transition ${settings.notifications[type] ? 'translate-x-6' : 'translate-x-1'}`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* System Tab */}
          {activeTab === 'system' && (
            <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-2">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">System Info</h3>
              <p className="text-sm text-gray-700 dark:text-gray-200">Firmware Version: v1.2.0</p>
              <p className="text-sm text-gray-700 dark:text-gray-200">Last Updated: 2025-09-15</p>
            </div>
          )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Actions</h3>
            <button
              onClick={handleSaveSettings}
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
            >
              <FiSave className="h-4 w-4" />
              <span>Save Settings</span>
            </button>
            <button
              onClick={handleResetSettings}
              className="w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              <FiRefreshCw className="h-4 w-4" />
              <span>Reset Default</span>
            </button>
          </div>

          {/* Device Status */}
          <div className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-xl space-y-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Device Status</h3>
            {[{ label: 'Network', icon: <FiWifi />, status: 'Connected' },
              { label: 'Camera', icon: <FiCamera />, status: 'Online' },
              { label: 'ESP32', icon: <FiCpu />, status: 'Online' }].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
                <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
