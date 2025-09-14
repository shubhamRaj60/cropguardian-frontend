import React, { useState, useEffect } from 'react';
import { FiDroplet, FiAlertTriangle, FiCheckCircle, FiRefreshCw, FiSettings } from 'react-icons/fi';

// Mock context provider for demonstration (in a real app, this would be imported)
const AppContext = React.createContext();

function AppProvider({ children }) {
  const [state, setState] = useState({
    tankLevel: 65,
    pumpStatus: 'Operational',
    valveStatus: 'Closed'
  });

  // Simulate gradual tank level changes
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        tankLevel: Math.max(5, Math.min(100, prev.tankLevel - 0.1))
      }));
    }, 60000); // Decrease by 0.1% every minute

    return () => clearInterval(interval);
  }, []);

  const refillTank = () => {
    setState(prev => ({ ...prev, tankLevel: 100 }));
  };

  const calibrateSensor = () => {
    // Simulate calibration process
    setTimeout(() => {
      setState(prev => ({ ...prev, tankLevel: prev.tankLevel + 1 }));
    }, 1000);
  };

  return (
    <AppContext.Provider value={{ state, refillTank, calibrateSensor }}>
      {children}
    </AppContext.Provider>
  );
}

function useApp() {
  const context = React.useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

function TankIndicator() {
  const { state, refillTank, calibrateSensor } = useApp();
  const [isRefilling, setIsRefilling] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);

  const handleRefill = () => {
    setIsRefilling(true);
    refillTank();
    setTimeout(() => setIsRefilling(false), 2000);
  };

  const handleCalibrate = () => {
    setIsCalibrating(true);
    calibrateSensor();
    setTimeout(() => setIsCalibrating(false), 1500);
  };

  const getTankColor = (level) => {
    if (level > 50) return 'text-green-600';
    if (level > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTankBgColor = (level) => {
    if (level > 50) return 'bg-green-100';
    if (level > 20) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  const getTankStatus = (level) => {
    if (level > 50) return 'Good';
    if (level > 20) return 'Low';
    return 'Critical';
  };

  const getTankIcon = (level) => {
    if (level > 20) return <FiCheckCircle className="h-5 w-5" />;
    return <FiAlertTriangle className="h-5 w-5" />;
  };

  // Calculate remaining volume (assuming 50L capacity)
  const remainingVolume = Math.round((state.tankLevel / 100) * 50);
  
  // Mock activity data
  const activityData = [
    { action: 'Last refill', value: '3 days ago' },
    { action: 'Last spray', value: '2 hours ago' },
    { action: 'Daily usage', value: '~8L' },
  ];

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <FiDroplet className="mr-2 text-blue-500" />
        Tank Status
      </h3>

      {/* Main Tank Display */}
      <div className="text-center mb-8">
        <div className="relative inline-block">
          {/* Tank Visual */}
          <div className="w-40 h-56 border-4 border-gray-300 rounded-lg rounded-b-2xl relative overflow-hidden bg-gray-50 shadow-inner">
            {/* Water with wave effect */}
            <div 
              className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ease-in-out ${
                state.tankLevel > 50 ? 'bg-blue-400' :
                state.tankLevel > 20 ? 'bg-yellow-400' : 'bg-red-400'
              }`}
              style={{ height: `${state.tankLevel}%` }}
            >
              {/* Wave effect */}
              <div className="absolute top-0 left-0 w-200 h-6 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave"></div>
            </div>
            
            {/* Tank Level Indicator */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gray-700 drop-shadow-sm">
                {state.tankLevel}%
              </span>
            </div>

            {/* Measurement markers */}
            <div className="absolute left-0 top-0 h-full w-4 flex flex-col justify-between py-2">
              {[0, 25, 50, 75, 100].map((mark) => (
                <div key={mark} className="flex items-center">
                  <div className="w-2 h-px bg-gray-400"></div>
                  <span className="text-xs text-gray-500 ml-1">{mark}%</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Tank Icon */}
          <div className="absolute -top-2 -right-2">
            <div className={`p-2 rounded-full ${getTankBgColor(state.tankLevel)} shadow-md`}>
              <FiDroplet className={`h-6 w-6 ${getTankColor(state.tankLevel)}`} />
            </div>
          </div>
        </div>
        
        <div className="mt-4">
          <h4 className="text-xl font-semibold text-gray-900">Main Tank</h4>
          <p className={`text-lg font-medium ${getTankColor(state.tankLevel)}`}>
            {getTankStatus(state.tankLevel)}
          </p>
        </div>
      </div>

      {/* Tank Details */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-gray-900">{state.tankLevel}%</p>
          <p className="text-sm text-gray-500">Current Level</p>
        </div>
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-gray-900">{remainingVolume}L</p>
          <p className="text-sm text-gray-500">Remaining Volume</p>
        </div>
      </div>

      {/* Tank Status Indicators */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <div className={getTankBgColor(state.tankLevel) + " p-2 rounded-full"}>
              {getTankIcon(state.tankLevel)}
            </div>
            <span className="text-sm font-medium text-gray-900">Tank Status</span>
          </div>
          <span className={`px-3 py-1 text-sm font-medium rounded-full ${getTankBgColor(state.tankLevel)} ${getTankColor(state.tankLevel)}`}>
            {getTankStatus(state.tankLevel)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-green-100">
              <FiCheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Pump Status</span>
          </div>
          <span className="px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
            {state.pumpStatus}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-full bg-green-100">
              <FiCheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <span className="text-sm font-medium text-gray-900">Valve Status</span>
          </div>
          <span className="px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-800">
            {state.valveStatus}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex space-x-3">
        <button 
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all ${
            isRefilling 
              ? 'bg-blue-400 text-white' 
              : 'bg-blue-500 hover:bg-blue-600 text-white'
          }`}
          onClick={handleRefill}
          disabled={isRefilling}
        >
          <FiRefreshCw className={`mr-2 ${isRefilling ? 'animate-spin' : ''}`} />
          {isRefilling ? 'Refilling...' : 'Refill Tank'}
        </button>
        <button 
          className={`flex-1 flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg font-medium transition-all ${
            isCalibrating
              ? 'bg-gray-200 text-gray-700'
              : 'bg-white hover:bg-gray-50 text-gray-700'
          }`}
          onClick={handleCalibrate}
          disabled={isCalibrating}
        >
          <FiSettings className={`mr-2 ${isCalibrating ? 'animate-spin' : ''}`} />
          {isCalibrating ? 'Calibrating...' : 'Calibrate Sensor'}
        </button>
      </div>

      {/* Tank History */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Recent Activity</h4>
        <div className="space-y-2">
          {activityData.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{item.action}</span>
              <span className="text-gray-900 font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Warning for critical level */}
      {state.tankLevel <= 20 && (
        <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
          <FiAlertTriangle className="h-6 w-6 text-red-600 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium text-red-800">Low Tank Level</h4>
            <p className="text-sm text-red-600 mt-1">
              Tank level is critically low. Please refill soon to avoid disruption.
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-20px); }
        }
        .animate-wave {
          animation: wave 3s linear infinite;
        }
      `}</style>
    </div>
  );
}

// Export for use in other components
export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <TankIndicator />
      </div>
    </AppProvider>
  );
}