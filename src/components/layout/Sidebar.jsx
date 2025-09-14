import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiX,
  FiHome,
  FiCamera,
  FiDroplet,
  FiBarChart2,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiUser,
  FiLogOut,
  FiMoon,
  FiSun,
  FiHelpCircle,
  FiBookmark,
  FiBell,
  FiActivity,
  FiWifi,
  FiWifiOff,
  FiRefreshCw
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext.jsx";
import logoImage from '../../assets/images/logo.jpg';

function Sidebar({ isOpen, collapsed = false, onClose, onCollapse, isDarkMode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: FiHome },
    { name: "Disease Detection", href: "/detection", icon: FiCamera },
    { name: "Pesticide Management", href: "/pesticide", icon: FiDroplet },
    { name: "Analytics", href: "/analytics", icon: FiBarChart2 },
    { name: "Settings", href: "/settings", icon: FiSettings },
  ];

  const quickActions = [
    { name: "Quick Scan", href: "/quick-scan", icon: FiActivity },
    { name: "Saved Reports", href: "/saved", icon: FiBookmark },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  const toggleDarkMode = () => {
    dispatch({ type: "TOGGLE_DARK_MODE" });
  };

  const refreshStatus = () => {
    dispatch({ type: "REFRESH_STATUS" });
  };

  // Tooltip component for collapsed state
  const Tooltip = ({ children, text }) => {
    return (
      <div className="relative group">
        {children}
        {collapsed && (
          <div className="absolute left-14 top-1/2 -translate-y-1/2 z-50 
            bg-gray-900 text-white text-xs font-medium px-2 py-1 rounded-md shadow-lg
            opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none
            whitespace-nowrap">
            {text}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && window.innerWidth < 1024 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 backdrop-blur-sm bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        id="sidebar"
        className={`fixed top-0 left-0 z-50 h-screen shadow-xl transition-all duration-300 flex flex-col
          ${collapsed ? 'w-20' : 'w-64'} 
          ${isOpen ? 'translate-x-0' : 'lg:translate-x-0 -translate-x-full'} 
          ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
      >
        {/* Logo + Collapse Button */}
        <div className={`flex items-center justify-between h-16 px-4 border-b
          ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          {!collapsed ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative h-16 w-16 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5"
                style={{
                  boxShadow: isDarkMode 
                    ? '0 0 10px rgba(74, 222, 128, 0.2)' 
                    : '0 0 10px rgba(22, 163, 74, 0.1)'
                }}
              >
                <img
                  src={logoImage}
                  alt="Agronavis Logo"
                  className="h-14 w-14 object-contain"
                  style={{
                    filter: isDarkMode ? 'brightness(1.2)' : 'none',
                  }}
                />
              </motion.div>
              <div>
                <h2 className="text-lg font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                  AGRONAVIS
                </h2>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  Smart Agriculture
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center"
            >
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="h-12 w-12 flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5"
                style={{
                  boxShadow: isDarkMode 
                    ? '0 0 10px rgba(74, 222, 128, 0.2)' 
                    : '0 0 10px rgba(22, 163, 74, 0.1)'
                }}
              >
                <img
                  src={logoImage}
                  alt="Agronavis Logo"
                  className="h-10 w-10 object-contain"
                  style={{
                    filter: isDarkMode ? 'brightness(1.2)' : 'none',
                  }}
                />
              </motion.div>
            </motion.div>
          )}
          <div className="flex items-center gap-2">
            <button onClick={onCollapse} className="hidden lg:flex p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              {collapsed ? <FiChevronRight className="h-5 w-5" /> : <FiChevronLeft className="h-5 w-5" />}
            </button>
            <button onClick={onClose} className="lg:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <FiX className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          <div className="px-4 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {!collapsed && "Main Navigation"}
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Tooltip key={item.name} text={item.name}>
                <Link
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-md text-sm font-medium transition-all duration-200 
                    ${active 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : isDarkMode 
                        ? 'text-gray-300 hover:bg-gray-800' 
                        : 'text-gray-700 hover:bg-gray-100'}`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="truncate">{item.name}</span>
                  )}
                  {active && !collapsed && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-white/80 animate-pulse"></div>
                  )}
                </Link>
              </Tooltip>
            );
          })}

          {/* Quick Actions Section */}
          {!collapsed && (
            <>
              <div className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Quick Actions
              </div>
              {quickActions.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-md text-sm font-medium transition-all duration-200 
                      ${active 
                        ? 'bg-blue-500 text-white shadow-md' 
                        : isDarkMode 
                          ? 'text-gray-300 hover:bg-gray-800' 
                          : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </Link>
                );
              })}
            </>
          )}
        </nav>

        {/* Theme Toggle */}
        <div className={`px-4 py-3 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <button
            onClick={toggleDarkMode}
            className={`flex items-center gap-3 w-full p-2 rounded-md text-sm font-medium transition-colors
              ${isDarkMode ? 'hover:bg-gray-800 text-white' : 'hover:bg-gray-100 text-gray-700'}`}
          >
            {isDarkMode ? (
              <FiSun className="w-5 h-5 flex-shrink-0" />
            ) : (
              <FiMoon className="w-5 h-5 flex-shrink-0" />
            )}
            {!collapsed && (
              <span className="truncate">
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
            )}
          </button>
        </div>

        {/* System Status */}
        <div className={`border-t p-4 text-sm ${isDarkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">System Status</span>
            <button 
              onClick={refreshStatus}
              className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Refresh status"
            >
              <FiRefreshCw className="w-4 h-4" />
            </button>
          </div>
          
          {!collapsed && (
            <>
              <div className="flex items-center justify-between mb-3">
                <span>Overall</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize
                  ${state.systemStatus === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : state.systemStatus === 'warning' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}`}>
                  {state.systemStatus}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {state.cameraStatus === 'online' ? (
                      <FiWifi className="w-3.5 h-3.5 text-green-500" />
                    ) : (
                      <FiWifiOff className="w-3.5 h-3.5 text-red-500" />
                    )}
                    <span>Camera</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full capitalize
                    ${state.cameraStatus === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}`}>
                    {state.cameraStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {state.espStatus === 'online' ? (
                      <FiActivity className="w-3.5 h-3.5 text-green-500" />
                    ) : (
                      <FiActivity className="w-3.5 h-3.5 text-red-500" />
                    )}
                    <span>ESP32</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full capitalize
                    ${state.espStatus === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}`}>
                    {state.espStatus}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile & Logout */}
        <div className={`border-t p-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium">
              {state.user?.name?.[0]?.toUpperCase() || <FiUser className="w-5 h-5" />}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{state.user?.name || "User"}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{state.user?.email}</p>
              </div>
            )}
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleLogout}
              className={`flex items-center justify-center gap-2 flex-1 p-2 rounded-md text-sm font-medium transition-colors
                ${isDarkMode ? 'hover:bg-gray-800 text-red-400' : 'hover:bg-gray-100 text-red-600'}`}
            >
              <FiLogOut className="w-4 h-4" />
              {!collapsed && <span>Logout</span>}
            </button>
            
            <Link
              to="/help"
              className={`flex items-center justify-center gap-2 p-2 rounded-md text-sm font-medium transition-colors
                ${isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
            >
              <FiHelpCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;