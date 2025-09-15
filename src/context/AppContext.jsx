import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  isDarkMode: false,
  sidebarCollapsed: false,
  language: 'en',

  systemStatus: 'online',
  cameraStatus: 'online',
  espStatus: 'online',

  recentDetections: [],
  currentDetection: null,

  tankLevel: 75,
  pesticideTypes: [
    { id: 1, name: 'Fungicide A', remaining: 80, capacity: 100, type: 'fungicide' },
    { id: 2, name: 'Insecticide B', remaining: 60, capacity: 100, type: 'insecticide' },
    { id: 3, name: 'Herbicide C', remaining: 90, capacity: 100, type: 'herbicide' }
  ],

  settings: {
    autoSpray: true,
    detectionThreshold: 0.7,
    sprayDuration: 5,
    alertEnabled: true,
    notificationsEnabled: true,
    soundEnabled: false
  },

  analytics: {
    totalDetections: 156,
    totalSprays: 89,
    accuracy: 94.2,
    uptime: 99.1,
    dailyAverage: 12.4
  },

  user: {
    name: 'Farm Manager',
    email: 'manager@farm.com',
    role: 'admin',
    avatar: null,
    lastLogin: new Date().toISOString()
  },

  notifications: [],
  quickScanResults: [], // Added for SavedReports
  isLoading: false,
  lastUpdate: new Date().toISOString()
}

// Action types
const actionTypes = {
  TOGGLE_DARK_MODE: 'TOGGLE_DARK_MODE',
  SET_DARK_MODE: 'SET_DARK_MODE',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  CHANGE_LANGUAGE: 'CHANGE_LANGUAGE',

  UPDATE_SYSTEM_STATUS: 'UPDATE_SYSTEM_STATUS',
  REFRESH_STATUS: 'REFRESH_STATUS',
  EMERGENCY_STOP: 'EMERGENCY_STOP',
  RESET_SYSTEM: 'RESET_SYSTEM',
  REFILL_TANK: 'REFILL_TANK',

  ADD_DETECTION: 'ADD_DETECTION',
  SET_CURRENT_DETECTION: 'SET_CURRENT_DETECTION',
  CLEAR_DETECTIONS: 'CLEAR_DETECTIONS',

  ADD_PESTICIDE: 'ADD_PESTICIDE',
  REMOVE_PESTICIDE: 'REMOVE_PESTICIDE',
  UPDATE_PESTICIDE: 'UPDATE_PESTICIDE',

  UPDATE_TANK_LEVEL: 'UPDATE_TANK_LEVEL',

  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  RESET_SETTINGS: 'RESET_SETTINGS',

  UPDATE_ANALYTICS: 'UPDATE_ANALYTICS',
  UPDATE_USER: 'UPDATE_USER',
  LOGOUT: 'LOGOUT',

  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  CLEAR_NOTIFICATIONS: 'CLEAR_NOTIFICATIONS',

  // Quick Scan Reports
  ADD_QUICK_SCAN_REPORT: 'ADD_QUICK_SCAN_REPORT',
  CLEAR_QUICK_SCAN_REPORTS: 'CLEAR_QUICK_SCAN_REPORTS',

  SET_LOADING: 'SET_LOADING',
  UPDATE_TIMESTAMP: 'UPDATE_TIMESTAMP'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    // UI
    case actionTypes.TOGGLE_DARK_MODE:
      return { ...state, isDarkMode: !state.isDarkMode }
    case actionTypes.SET_DARK_MODE:
      return { ...state, isDarkMode: action.payload }
    case actionTypes.TOGGLE_SIDEBAR:
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    case actionTypes.CHANGE_LANGUAGE:
      return { ...state, language: action.payload }

    // System status
    case actionTypes.UPDATE_SYSTEM_STATUS:
      return {
        ...state,
        systemStatus: action.payload.status,
        cameraStatus: action.payload.cameraStatus || state.cameraStatus,
        espStatus: action.payload.espStatus || state.espStatus
      }
    case actionTypes.REFRESH_STATUS:
      return {
        ...state,
        systemStatus: Math.random() > 0.1 ? 'online' : 'offline',
        cameraStatus: Math.random() > 0.2 ? 'online' : 'offline',
        espStatus: Math.random() > 0.15 ? 'online' : 'offline'
      }

    // Emergency + controls
    case actionTypes.EMERGENCY_STOP:
      return {
        ...state,
        systemStatus: 'stopped',
        settings: { ...state.settings, autoSpray: false },
        notifications: [
          {
            id: Date.now(),
            type: 'emergency',
            message: '🚨 Emergency Stop Activated!',
            timestamp: new Date().toISOString(),
            read: false
          },
          ...state.notifications
        ]
      }

    case actionTypes.RESET_SYSTEM:
      return {
        ...state,
        systemStatus: 'online',
        settings: { ...initialState.settings },
        tankLevel: 100,
        notifications: [
          {
            id: Date.now(),
            type: 'system',
            message: '✅ System has been reset',
            timestamp: new Date().toISOString(),
            read: false
          },
          ...state.notifications
        ]
      }

    case actionTypes.REFILL_TANK:
      return {
        ...state,
        tankLevel: 100,
        notifications: [
          {
            id: Date.now(),
            type: 'system',
            message: '🧴 Tank manually refilled',
            timestamp: new Date().toISOString(),
            read: false
          },
          ...state.notifications
        ]
      }

    // Detection
    case actionTypes.ADD_DETECTION: {
      const newDetection = { ...action.payload, id: Date.now(), timestamp: new Date().toISOString() }
      let newNotifications = state.notifications
      if (state.settings.notificationsEnabled) {
        newNotifications = [
          { id: Date.now(), type: 'detection', message: `New ${action.payload.disease} detected`, timestamp: new Date().toISOString(), read: false },
          ...state.notifications
        ].slice(0, 20)
      }
      return {
        ...state,
        recentDetections: [newDetection, ...state.recentDetections.slice(0, 9)],
        analytics: { ...state.analytics, totalDetections: state.analytics.totalDetections + 1, dailyAverage: ((state.analytics.totalDetections + 1) / 30).toFixed(1) },
        notifications: newNotifications
      }
    }

    case actionTypes.SET_CURRENT_DETECTION:
      return { ...state, currentDetection: action.payload }
    case actionTypes.CLEAR_DETECTIONS:
      return { ...state, recentDetections: [] }

    // Pesticide CRUD
    case actionTypes.ADD_PESTICIDE:
      return { ...state, pesticideTypes: [action.payload, ...state.pesticideTypes] }

    case actionTypes.REMOVE_PESTICIDE:
      return { ...state, pesticideTypes: state.pesticideTypes.filter(p => p.id !== action.payload) }

    case actionTypes.UPDATE_PESTICIDE:
      return {
        ...state,
        pesticideTypes: state.pesticideTypes.map(p => p.id === action.payload.id ? { ...p, ...action.payload.updates } : p)
      }

    // Tank level
    case actionTypes.UPDATE_TANK_LEVEL:
      return { ...state, tankLevel: action.payload }

    // Settings
    case actionTypes.UPDATE_SETTINGS:
      return { ...state, settings: { ...state.settings, ...action.payload } }
    case actionTypes.RESET_SETTINGS:
      return { ...state, settings: initialState.settings }

    // Analytics & user
    case actionTypes.UPDATE_ANALYTICS:
      return { ...state, analytics: { ...state.analytics, ...action.payload } }
    case actionTypes.UPDATE_USER:
      return { ...state, user: { ...state.user, ...action.payload } }
    case actionTypes.LOGOUT:
      return { ...initialState, isDarkMode: state.isDarkMode, language: state.language }

    // Notifications
    case actionTypes.ADD_NOTIFICATION:
      return { ...state, notifications: [{ id: Date.now(), timestamp: new Date().toISOString(), read: false, ...action.payload }, ...state.notifications].slice(0, 20) }
    case actionTypes.REMOVE_NOTIFICATION:
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) }
    case actionTypes.CLEAR_NOTIFICATIONS:
      return { ...state, notifications: [] }

    // Quick Scan Reports
    case actionTypes.ADD_QUICK_SCAN_REPORT:
      return { 
        ...state, 
        quickScanResults: [
          { ...action.payload, id: Date.now(), date: new Date() }, 
          ...state.quickScanResults
        ].slice(0, 20)
      }
    case actionTypes.CLEAR_QUICK_SCAN_REPORTS:
      return { ...state, quickScanResults: [] }

    // App state
    case actionTypes.SET_LOADING:
      return { ...state, isLoading: action.payload }
    case actionTypes.UPDATE_TIMESTAMP:
      return { ...state, lastUpdate: new Date().toISOString() }

    default:
      return state
  }
}

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load saved preferences
  useEffect(() => {
    try {
      const savedDarkMode = localStorage.getItem('darkMode')
      const savedLanguage = localStorage.getItem('language')
      const savedSettings = localStorage.getItem('appSettings')

      if (savedDarkMode !== null) dispatch({ type: actionTypes.SET_DARK_MODE, payload: JSON.parse(savedDarkMode) })
      if (savedLanguage) dispatch({ type: actionTypes.CHANGE_LANGUAGE, payload: savedLanguage })
      if (savedSettings) dispatch({ type: actionTypes.UPDATE_SETTINGS, payload: JSON.parse(savedSettings) })
    } catch (error) {
      console.error('Error loading preferences:', error)
    }
  }, [])

  // Save preferences
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(state.isDarkMode))
    localStorage.setItem('language', state.language)
    localStorage.setItem('appSettings', JSON.stringify(state.settings))
  }, [state.isDarkMode, state.language, state.settings])

  // Dark mode class
  useEffect(() => {
    const html = document.documentElement
    if (state.isDarkMode) html.classList.add('dark')
    else html.classList.remove('dark')
  }, [state.isDarkMode])

  // Simulate real-time updates
  useEffect(() => {
    const intervals = []

    intervals.push(setInterval(() => {
      if (Math.random() > 0.95) {
        dispatch({ type: actionTypes.UPDATE_SYSTEM_STATUS, payload: { status: Math.random() > 0.5 ? 'online' : 'warning', cameraStatus: Math.random() > 0.8 ? 'offline' : 'online', espStatus: Math.random() > 0.9 ? 'offline' : 'online' } })
      }
    }, 5000))

    intervals.push(setInterval(() => {
      if (Math.random() > 0.98) {
        const newLevel = Math.max(0, state.tankLevel + (Math.random() - 0.5) * 5)
        dispatch({ type: actionTypes.UPDATE_TANK_LEVEL, payload: newLevel })
      }
    }, 5000))

    intervals.push(setInterval(() => {
      if (Math.random() > 0.96 && state.settings.autoSpray) {
        const diseases = ['Leaf Rust', 'Powdery Mildew', 'Aphid Infestation', 'Leaf Spot']
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)]
        dispatch({ type: actionTypes.ADD_DETECTION, payload: { disease: randomDisease, confidence: (Math.random() * 0.3 + 0.7).toFixed(2), image: null, actionTaken: 'sprayed' } })
        dispatch({ type: actionTypes.UPDATE_ANALYTICS, payload: { totalSprays: state.analytics.totalSprays + 1 } })
      }
    }, 10000))

    return () => intervals.forEach(i => clearInterval(i))
  }, [state.tankLevel, state.settings.autoSpray, state.analytics.totalSprays])

  // Actions
  const actions = {
    toggleDarkMode: () => dispatch({ type: actionTypes.TOGGLE_DARK_MODE }),
    setDarkMode: (mode) => dispatch({ type: actionTypes.SET_DARK_MODE, payload: mode }),
    toggleSidebar: () => dispatch({ type: actionTypes.TOGGLE_SIDEBAR }),
    changeLanguage: (lang) => dispatch({ type: actionTypes.CHANGE_LANGUAGE, payload: lang }),

    updateSystemStatus: (status) => dispatch({ type: actionTypes.UPDATE_SYSTEM_STATUS, payload: status }),
    refreshStatus: () => dispatch({ type: actionTypes.REFRESH_STATUS }),
    emergencyStop: () => dispatch({ type: actionTypes.EMERGENCY_STOP }),
    resetSystem: () => dispatch({ type: actionTypes.RESET_SYSTEM }),
    refillTank: () => dispatch({ type: actionTypes.REFILL_TANK }),

    addDetection: (detection) => dispatch({ type: actionTypes.ADD_DETECTION, payload: detection }),
    setCurrentDetection: (detection) => dispatch({ type: actionTypes.SET_CURRENT_DETECTION, payload: detection }),
    clearDetections: () => dispatch({ type: actionTypes.CLEAR_DETECTIONS }),

    addPesticide: (pesticide) => dispatch({ type: actionTypes.ADD_PESTICIDE, payload: pesticide }),
    removePesticide: (id) => dispatch({ type: actionTypes.REMOVE_PESTICIDE, payload: id }),
    updatePesticide: (id, updates) => dispatch({ type: actionTypes.UPDATE_PESTICIDE, payload: { id, updates } }),

    updateTankLevel: (level) => dispatch({ type: actionTypes.UPDATE_TANK_LEVEL, payload: level }),

    updateSettings: (settings) => dispatch({ type: actionTypes.UPDATE_SETTINGS, payload: settings }),
    resetSettings: () => dispatch({ type: actionTypes.RESET_SETTINGS }),

    updateAnalytics: (analytics) => dispatch({ type: actionTypes.UPDATE_ANALYTICS, payload: analytics }),
    updateUser: (user) => dispatch({ type: actionTypes.UPDATE_USER, payload: user }),
    logout: () => dispatch({ type: actionTypes.LOGOUT }),

    addNotification: (notification) => dispatch({ type: actionTypes.ADD_NOTIFICATION, payload: notification }),
    removeNotification: (id) => dispatch({ type: actionTypes.REMOVE_NOTIFICATION, payload: id }),
    clearNotifications: () => dispatch({ type: actionTypes.CLEAR_NOTIFICATIONS }),

    addQuickScanReport: (report) => dispatch({ type: actionTypes.ADD_QUICK_SCAN_REPORT, payload: report }),
    clearQuickScanReports: () => dispatch({ type: actionTypes.CLEAR_QUICK_SCAN_REPORTS }),

    setLoading: (loading) => dispatch({ type: actionTypes.SET_LOADING, payload: loading }),
    updateTimestamp: () => dispatch({ type: actionTypes.UPDATE_TIMESTAMP })
  }

  return <AppContext.Provider value={{ state, dispatch, actions, actionTypes }}>{children}</AppContext.Provider>
}

// Hook
export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within an AppProvider')
  return context
}
