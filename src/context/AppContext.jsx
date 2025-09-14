import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  // UI and preferences
  isDarkMode: false,
  sidebarCollapsed: false,
  language: 'en',
  
  // System status
  systemStatus: 'online',
  cameraStatus: 'online',
  espStatus: 'online',
  
  // Detection data
  recentDetections: [],
  currentDetection: null,
  
  // Pesticide data
  tankLevel: 75,
  pesticideTypes: [
    { id: 1, name: 'Fungicide A', remaining: 80, type: 'fungicide' },
    { id: 2, name: 'Insecticide B', remaining: 60, type: 'insecticide' },
    { id: 3, name: 'Herbicide C', remaining: 90, type: 'herbicide' }
  ],
  
  // System settings
  settings: {
    autoSpray: true,
    detectionThreshold: 0.7,
    sprayDuration: 5,
    alertEnabled: true,
    notificationsEnabled: true,
    soundEnabled: false
  },
  
  // Analytics data
  analytics: {
    totalDetections: 156,
    totalSprays: 89,
    accuracy: 94.2,
    uptime: 99.1,
    dailyAverage: 12.4
  },
  
  // User data
  user: {
    name: 'Farm Manager',
    email: 'manager@farm.com',
    role: 'admin',
    avatar: null,
    lastLogin: new Date().toISOString()
  },
  
  // Notifications
  notifications: [],
  
  // App state
  isLoading: false,
  lastUpdate: new Date().toISOString()
}

// Action types
const actionTypes = {
  // UI actions
  TOGGLE_DARK_MODE: 'TOGGLE_DARK_MODE',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  CHANGE_LANGUAGE: 'CHANGE_LANGUAGE',
  
  // System status actions
  UPDATE_SYSTEM_STATUS: 'UPDATE_SYSTEM_STATUS',
  REFRESH_STATUS: 'REFRESH_STATUS',
  
  // Detection actions
  ADD_DETECTION: 'ADD_DETECTION',
  SET_CURRENT_DETECTION: 'SET_CURRENT_DETECTION',
  CLEAR_DETECTIONS: 'CLEAR_DETECTIONS',
  
  // Pesticide actions
  UPDATE_TANK_LEVEL: 'UPDATE_TANK_LEVEL',
  UPDATE_PESTICIDE: 'UPDATE_PESTICIDE',
  
  // Settings actions
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  RESET_SETTINGS: 'RESET_SETTINGS',
  
  // Analytics actions
  UPDATE_ANALYTICS: 'UPDATE_ANALYTICS',
  
  // User actions
  UPDATE_USER: 'UPDATE_USER',
  LOGOUT: 'LOGOUT',
  
  // Notification actions
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  CLEAR_NOTIFICATIONS: 'CLEAR_NOTIFICATIONS',
  
  // App state actions
  SET_LOADING: 'SET_LOADING',
  UPDATE_TIMESTAMP: 'UPDATE_TIMESTAMP'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    // UI actions
    case actionTypes.TOGGLE_DARK_MODE:
      return {
        ...state,
        isDarkMode: !state.isDarkMode
      }
    
    case actionTypes.TOGGLE_SIDEBAR:
      return {
        ...state,
        sidebarCollapsed: !state.sidebarCollapsed
      }
    
    case actionTypes.CHANGE_LANGUAGE:
      return {
        ...state,
        language: action.payload
      }
    
    // System status actions
    case actionTypes.UPDATE_SYSTEM_STATUS:
      return {
        ...state,
        systemStatus: action.payload.status,
        cameraStatus: action.payload.cameraStatus || state.cameraStatus,
        espStatus: action.payload.espStatus || state.espStatus
      }
    
    case actionTypes.REFRESH_STATUS:
      // Simulate status refresh
      return {
        ...state,
        systemStatus: Math.random() > 0.1 ? 'online' : 'offline',
        cameraStatus: Math.random() > 0.2 ? 'online' : 'offline',
        espStatus: Math.random() > 0.15 ? 'online' : 'offline'
      }
    
    // Detection actions
    case actionTypes.ADD_DETECTION:
      const newDetection = {
        ...action.payload,
        id: Date.now(),
        timestamp: new Date().toISOString()
      }
      
      // Add notification for new detection if enabled
      let newNotifications = state.notifications
      if (state.settings.notificationsEnabled) {
        newNotifications = [
          {
            id: Date.now(),
            type: 'detection',
            message: `New ${action.payload.disease} detected`,
            timestamp: new Date().toISOString(),
            read: false
          },
          ...state.notifications
        ].slice(0, 20) // Keep only latest 20 notifications
      }
      
      return {
        ...state,
        recentDetections: [newDetection, ...state.recentDetections.slice(0, 9)],
        analytics: {
          ...state.analytics,
          totalDetections: state.analytics.totalDetections + 1,
          dailyAverage: ((state.analytics.totalDetections + 1) / 30).toFixed(1)
        },
        notifications: newNotifications
      }
    
    case actionTypes.SET_CURRENT_DETECTION:
      return {
        ...state,
        currentDetection: action.payload
      }
    
    case actionTypes.CLEAR_DETECTIONS:
      return {
        ...state,
        recentDetections: []
      }
    
    // Pesticide actions
    case actionTypes.UPDATE_TANK_LEVEL:
      return {
        ...state,
        tankLevel: action.payload
      }
    
    case actionTypes.UPDATE_PESTICIDE:
      return {
        ...state,
        pesticideTypes: state.pesticideTypes.map(pesticide =>
          pesticide.id === action.payload.id
            ? { ...pesticide, ...action.payload.updates }
            : pesticide
        )
      }
    
    // Settings actions
    case actionTypes.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    
    case actionTypes.RESET_SETTINGS:
      return {
        ...state,
        settings: initialState.settings
      }
    
    // Analytics actions
    case actionTypes.UPDATE_ANALYTICS:
      return {
        ...state,
        analytics: { ...state.analytics, ...action.payload }
      }
    
    // User actions
    case actionTypes.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }
    
    case actionTypes.LOGOUT:
      return {
        ...initialState,
        // Keep some settings on logout
        isDarkMode: state.isDarkMode,
        language: state.language
      }
    
    // Notification actions
    case actionTypes.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [
          {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            read: false,
            ...action.payload
          },
          ...state.notifications
        ].slice(0, 20) // Keep only latest 20 notifications
      }
    
    case actionTypes.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(
          notification => notification.id !== action.payload
        )
      }
    
    case actionTypes.CLEAR_NOTIFICATIONS:
      return {
        ...state,
        notifications: []
      }
    
    // App state actions
    case actionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      }
    
    case actionTypes.UPDATE_TIMESTAMP:
      return {
        ...state,
        lastUpdate: new Date().toISOString()
      }
    
    default:
      return state
  }
}

// Provider component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load saved preferences from localStorage
  useEffect(() => {
    try {
      const savedDarkMode = localStorage.getItem('darkMode')
      if (savedDarkMode !== null) {
        dispatch({
          type: actionTypes.TOGGLE_DARK_MODE,
          payload: JSON.parse(savedDarkMode)
        })
      }
      
      const savedLanguage = localStorage.getItem('language')
      if (savedLanguage) {
        dispatch({
          type: actionTypes.CHANGE_LANGUAGE,
          payload: savedLanguage
        })
      }
      
      const savedSettings = localStorage.getItem('appSettings')
      if (savedSettings) {
        dispatch({
          type: actionTypes.UPDATE_SETTINGS,
          payload: JSON.parse(savedSettings)
        })
      }
    } catch (error) {
      console.error('Error loading saved preferences:', error)
    }
  }, [])

  // Save preferences to localStorage when they change
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(state.isDarkMode))
    localStorage.setItem('language', state.language)
    localStorage.setItem('appSettings', JSON.stringify(state.settings))
  }, [state.isDarkMode, state.language, state.settings])

  // Apply dark mode class to HTML element
  useEffect(() => {
    const html = document.documentElement
    if (state.isDarkMode) {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }, [state.isDarkMode])

  // Simulate real-time updates
  useEffect(() => {
    const intervals = []
    
    // System status updates
    intervals.push(setInterval(() => {
      if (Math.random() > 0.95) {
        dispatch({
          type: actionTypes.UPDATE_SYSTEM_STATUS,
          payload: {
            status: Math.random() > 0.5 ? 'online' : 'warning',
            cameraStatus: Math.random() > 0.8 ? 'offline' : 'online',
            espStatus: Math.random() > 0.9 ? 'offline' : 'online'
          }
        })
      }
    }, 5000))
    
    // Tank level simulation
    intervals.push(setInterval(() => {
      if (Math.random() > 0.98) {
        const newLevel = Math.max(0, state.tankLevel + (Math.random() - 0.5) * 5)
        dispatch({
          type: actionTypes.UPDATE_TANK_LEVEL,
          payload: newLevel
        })
      }
    }, 5000))
    
    // Simulate occasional detections
    intervals.push(setInterval(() => {
      if (Math.random() > 0.96 && state.settings.autoSpray) {
        const diseases = ['Leaf Rust', 'Powdery Mildew', 'Aphid Infestation', 'Leaf Spot']
        const randomDisease = diseases[Math.floor(Math.random() * diseases.length)]
        
        dispatch({
          type: actionTypes.ADD_DETECTION,
          payload: {
            disease: randomDisease,
            confidence: (Math.random() * 0.3 + 0.7).toFixed(2), // 0.7-1.0
            image: null,
            actionTaken: 'sprayed'
          }
        })
        
        // Update analytics
        dispatch({
          type: actionTypes.UPDATE_ANALYTICS,
          payload: {
            totalSprays: state.analytics.totalSprays + 1
          }
        })
      }
    }, 10000))
    
    // Cleanup intervals on unmount
    return () => intervals.forEach(interval => clearInterval(interval))
  }, [state.tankLevel, state.settings.autoSpray, state.analytics.totalSprays])

  // Create actions object for easier dispatching
  const actions = {
    toggleDarkMode: () => dispatch({ type: actionTypes.TOGGLE_DARK_MODE }),
    toggleSidebar: () => dispatch({ type: actionTypes.TOGGLE_SIDEBAR }),
    changeLanguage: (lang) => dispatch({ type: actionTypes.CHANGE_LANGUAGE, payload: lang }),
    updateSystemStatus: (status) => dispatch({ type: actionTypes.UPDATE_SYSTEM_STATUS, payload: status }),
    refreshStatus: () => dispatch({ type: actionTypes.REFRESH_STATUS }),
    addDetection: (detection) => dispatch({ type: actionTypes.ADD_DETECTION, payload: detection }),
    setCurrentDetection: (detection) => dispatch({ type: actionTypes.SET_CURRENT_DETECTION, payload: detection }),
    clearDetections: () => dispatch({ type: actionTypes.CLEAR_DETECTIONS }),
    updateTankLevel: (level) => dispatch({ type: actionTypes.UPDATE_TANK_LEVEL, payload: level }),
    updatePesticide: (id, updates) => dispatch({ type: actionTypes.UPDATE_PESTICIDE, payload: { id, updates } }),
    updateSettings: (settings) => dispatch({ type: actionTypes.UPDATE_SETTINGS, payload: settings }),
    resetSettings: () => dispatch({ type: actionTypes.RESET_SETTINGS }),
    updateAnalytics: (analytics) => dispatch({ type: actionTypes.UPDATE_ANALYTICS, payload: analytics }),
    updateUser: (user) => dispatch({ type: actionTypes.UPDATE_USER, payload: user }),
    logout: () => dispatch({ type: actionTypes.LOGOUT }),
    addNotification: (notification) => dispatch({ type: actionTypes.ADD_NOTIFICATION, payload: notification }),
    removeNotification: (id) => dispatch({ type: actionTypes.REMOVE_NOTIFICATION, payload: id }),
    clearNotifications: () => dispatch({ type: actionTypes.CLEAR_NOTIFICATIONS }),
    setLoading: (loading) => dispatch({ type: actionTypes.SET_LOADING, payload: loading }),
    updateTimestamp: () => dispatch({ type: actionTypes.UPDATE_TIMESTAMP })
  }

  const value = {
    state,
    dispatch,
    actions,
    actionTypes
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// Custom hook to use the context
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}