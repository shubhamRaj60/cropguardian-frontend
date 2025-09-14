import React, { useState, useEffect, createContext, useContext } from 'react';
import { FiActivity, FiTrendingUp, FiAlertTriangle, FiCheckCircle, FiClock, FiCloud, FiCalendar, FiCpu, FiSun, FiMoon } from 'react-icons/fi';

// Theme context for dark mode
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if user has a dark mode preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    // Update localStorage and document class when theme changes
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// Mock context provider for demonstration
const AppContext = createContext();

function AppProvider({ children }) {
  const [state, setState] = useState({
    systemStatus: 'online',
    tankLevel: 65,
    cameraStatus: 'online',
  });

  // Simulate gradual tank level changes
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        tankLevel: Math.max(5, Math.min(100, prev.tankLevel - 0.05))
      }));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AppContext.Provider value={{ state }}>
      {children}
    </AppContext.Provider>
  );
}

function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// StatusCard component
function StatusCard({ title, value, icon, status, description, trend }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
      case 'good':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'offline':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
      default:
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
    }
  };

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'system':
        return <FiActivity className="h-6 w-6" />;
      case 'tank':
        return <FiTrendingUp className="h-6 w-6" />;
      case 'camera':
        return <FiAlertTriangle className="h-6 w-6" />;
      case 'detection':
        return <FiCheckCircle className="h-6 w-6" />;
      default:
        return <FiActivity className="h-6 w-6" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{description}</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/30 p-3 rounded-lg">
          {getIcon(icon)}
        </div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
          {status}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">{trend}</span>
      </div>
    </div>
  );
}

// ActivityFeed component
function ActivityFeed() {
  const activities = [
    { id: 1, action: 'System Check', time: '2 minutes ago', status: 'completed' },
    { id: 2, action: 'Field B Spray', time: '15 minutes ago', status: 'in-progress' },
    { id: 3, action: 'Detection Alert', time: '1 hour ago', status: 'completed' },
    { id: 4, action: 'Tank Refill', time: '3 hours ago', status: 'completed' },
    { id: 5, action: 'Camera Calibration', time: '5 hours ago', status: 'completed' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Activity</h3>
        <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors duration-200">
            <div className={`w-3 h-3 rounded-full ${
              activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
            }`}></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
            </div>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              activity.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
            }`}>
              {activity.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// QuickActions component
function QuickActions() {
  const actions = [
    { id: 1, name: 'Start Spraying', icon: <FiActivity className="h-5 w-5" />, color: 'bg-green-500 hover:bg-green-600' },
    { id: 2, name: 'Stop System', icon: <FiAlertTriangle className="h-5 w-5" />, color: 'bg-red-500 hover:bg-red-600' },
    { id: 3, name: 'Schedule', icon: <FiClock className="h-5 w-5" />, color: 'bg-blue-500 hover:bg-blue-600' },
    { id: 4, name: 'Calibrate', icon: <FiTrendingUp className="h-5 w-5" />, color: 'bg-yellow-500 hover:bg-yellow-600' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action.id}
            className={`flex flex-col items-center justify-center p-4 rounded-xl ${action.color} text-white transition-all duration-300 transform hover:scale-105`}
          >
            <div className="mb-2">{action.icon}</div>
            <span className="text-sm font-medium">{action.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// SystemOverview component
function SystemOverview() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">System Overview</h3>
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg border border-blue-100 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Coverage</h4>
            <FiCloud className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">85%</p>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg border border-green-100 dark:border-green-800">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Efficiency</h4>
            <FiTrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">92%</p>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
          </div>
        </div>
        
        <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-lg border border-yellow-100 dark:border-yellow-800">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Usage Today</h4>
            <FiCalendar className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">18L</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">~40% of daily capacity</p>
        </div>
        
        <div className="bg-purple-50 dark:bg-purple-900/30 p-4 rounded-lg border border-purple-100 dark:border-purple-800">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Devices</h4>
            <FiCpu className="h-5 w-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">4/5</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">1 camera offline</p>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const { state } = useApp();
  const { isDarkMode, toggleTheme } = useTheme();

  // Mock data for enhanced dashboard
  const mockDetections = [
    { id: 1, disease: 'Leaf Blight', confidence: 0.92, severity: 'high', time: '2 min ago', location: 'Field A' },
    { id: 2, disease: 'Powdery Mildew', confidence: 0.78, severity: 'medium', time: '15 min ago', location: 'Field B' },
    { id: 3, disease: 'Rust', confidence: 0.85, severity: 'medium', time: '1 hour ago', location: 'Field C' },
    { id: 4, disease: 'Bacterial Spot', confidence: 0.67, severity: 'low', time: '2 hours ago', location: 'Field A' },
    { id: 5, disease: 'Anthracnose', confidence: 0.89, severity: 'high', time: '3 hours ago', location: 'Field D' }
  ];

  const systemMetrics = [
    { label: 'Uptime', value: '99.2%', icon: FiActivity, color: 'text-green-600' },
    { label: 'Accuracy', value: '94.5%', icon: FiTrendingUp, color: 'text-blue-600' },
    { label: 'Alerts', value: '3', icon: FiAlertTriangle, color: 'text-yellow-600' },
    { label: 'Completed Tasks', value: '156', icon: FiCheckCircle, color: 'text-blue-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6 space-y-8 transition-colors duration-300">
      {/* Enhanced Page Header */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Monitor your intelligent pesticide sprinkling system in real-time
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300"
            >
              {isDarkMode ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
            </button>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Last Updated</p>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Just now</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <FiActivity className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Status Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          title="System Status"
          value={state.systemStatus}
          icon="system"
          status={state.systemStatus}
          description="Overall system health"
          trend="+2.5%"
        />
        <StatusCard
          title="Tank Level"
          value={`${state.tankLevel}%`}
          icon="tank"
          status={state.tankLevel > 20 ? 'good' : 'warning'}
          description="Pesticide remaining"
          trend={state.tankLevel > 50 ? 'Stable' : 'Low'}
        />
        <StatusCard
          title="Active Cameras"
          value={state.cameraStatus === 'online' ? '2' : '0'}
          icon="camera"
          status={state.cameraStatus}
          description="Connected devices"
          trend="Online"
        />
        <StatusCard
          title="Today's Detections"
          value="12"
          icon="detection"
          status="good"
          description="Disease detections"
          trend="+3 from yesterday"
        />
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {systemMetrics.map((metric, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
              </div>
              <metric.icon className={`h-8 w-8 ${metric.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* System Overview */}
        <div className="lg:col-span-2">
          <SystemOverview />
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Enhanced Activity Feed and Recent Detections */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ActivityFeed />
        
        {/* Enhanced Recent Detections */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Detections</h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {mockDetections.map((detection) => (
              <div key={detection.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors duration-200">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-sm font-bold text-white">
                      {detection.disease.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{detection.disease}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{detection.location}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Confidence: {Math.round(detection.confidence * 100)}% • {detection.time}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                    detection.severity === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-800' :
                    detection.severity === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800' :
                    'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800'
                  }`}>
                    {detection.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-200">
              View Detection History
            </button>
          </div>
        </div>
      </div>

      {/* Weather and Environmental Data */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Weather Conditions</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Temperature</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">24°C</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Humidity</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">65%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Wind Speed</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">12 km/h</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Rain Forecast</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">20% chance</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Spray Schedule</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Field A - Completed</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Field B - In Progress</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Started 30 min ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Field C - Scheduled</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Tomorrow 8:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">System Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">CPU Usage</span>
                <span className="text-gray-900 dark:text-white">45%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">Memory</span>
                <span className="text-gray-900 dark:text-white">62%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">Storage</span>
                <span className="text-gray-900 dark:text-white">38%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '38%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export for use in other components
export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Dashboard />
      </AppProvider>
    </ThemeProvider>
  );
}