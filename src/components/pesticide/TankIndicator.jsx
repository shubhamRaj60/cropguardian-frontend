import React, { useState, useEffect } from 'react';
import { FiDroplet, FiAlertTriangle, FiCheckCircle, FiRefreshCw, FiSettings } from 'react-icons/fi';
import { useApp } from '../../context/AppContext.jsx';

function TankIndicator() {
  const { state, actions } = useApp();
  const [isRefilling, setIsRefilling] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);

  const handleRefill = () => {
    setIsRefilling(true);
    actions.updateTankLevel(100); // refill to 100%
    setTimeout(() => setIsRefilling(false), 2000);
  };

  const handleCalibrate = () => {
    setIsCalibrating(true);
    // Simulate calibration
    setTimeout(() => setIsCalibrating(false), 1500);
  };

  const getTankColor = (level) => {
    if (level > 50) return 'bg-green-400';
    if (level > 20) return 'bg-yellow-400';
    return 'bg-red-500';
  };

  const remainingVolume = Math.round((state.tankLevel / 100) * 50); // liters
  const estimatedSpraysLeft = Math.max(0, Math.floor(remainingVolume / 2)); // example: 2L per spray

  const activityData = [
    { action: 'Last refill', value: '3 days ago' },
    { action: 'Last spray', value: '2 hours ago' },
    { action: 'Daily usage', value: '~8L' },
  ];

  return (
    <div className="max-w-md mx-auto p-6 rounded-xl shadow-md bg-white dark:bg-gray-800 transition-colors">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center mb-6">
        <FiDroplet className="mr-2 text-blue-500 dark:text-blue-300" /> Tank Status
      </h3>

      {/* 3D Tank */}
      <div className="relative mx-auto w-40 h-56 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-inner overflow-hidden mb-6">
        {/* Liquid */}
        <div
          className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-in-out ${getTankColor(
            state.tankLevel
          )} opacity-80`}
          style={{
            height: `${state.tankLevel}%`,
            borderBottomLeftRadius: '8px',
            borderBottomRightRadius: '8px',
          }}
        >
          {/* Wave overlay */}
          <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-r from-white/30 via-white/50 to-white/30 animate-wave"></div>
        </div>

        {/* Tank level text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-900 dark:text-gray-100 font-bold drop-shadow-sm">
          <span className="text-2xl">{state.tankLevel}%</span>
          <span className="text-sm">{remainingVolume}L</span>
        </div>
      </div>

      {/* Tank Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg text-center">
          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{remainingVolume}L</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">Remaining Volume</p>
        </div>
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg text-center">
          <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{estimatedSpraysLeft}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">Estimated Sprays Left</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
            isRefilling ? 'bg-blue-400 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
          onClick={handleRefill}
          disabled={isRefilling}
        >
          <FiRefreshCw className={`mr-2 ${isRefilling ? 'animate-spin' : ''}`} />
          {isRefilling ? 'Refilling...' : 'Refill Tank'}
        </button>
        <button
          className={`flex-1 flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg font-medium transition-all ${
            isCalibrating ? 'bg-gray-200 text-gray-700' : 'bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-100'
          }`}
          onClick={handleCalibrate}
          disabled={isCalibrating}
        >
          <FiSettings className={`mr-2 ${isCalibrating ? 'animate-spin' : ''}`} />
          {isCalibrating ? 'Calibrating...' : 'Calibrate Sensor'}
        </button>
      </div>

      {/* Recent Activity */}
      <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">Recent Activity</h4>
        <div className="space-y-2">
          {activityData.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm text-gray-700 dark:text-gray-300">
              <span>{item.action}</span>
              <span className="font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Low Tank Alert */}
      {state.tankLevel <= 20 && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg flex items-start">
          <FiAlertTriangle className="h-6 w-6 text-red-600 dark:text-red-300 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-red-800 dark:text-red-200">Low Tank Level</h4>
            <p className="text-sm text-red-600 dark:text-red-200 mt-1">
              Tank level is critically low. Please refill soon to avoid disruption.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default TankIndicator;
