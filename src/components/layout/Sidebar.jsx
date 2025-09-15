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
  FiActivity,
  FiWifi,
  FiWifiOff,
  FiRefreshCw
} from "react-icons/fi";
import { motion } from "framer-motion";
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
    { name: "Quick Scan", icon: FiActivity, action: () => dispatch({ type: "START_QUICK_SCAN" }) },
    { name: "Saved Reports", icon: FiBookmark, action: () => navigate("/saved") },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login");
  };

  const toggleDarkMode = () => dispatch({ type: "TOGGLE_DARK_MODE" });
  const refreshStatus = () => dispatch({ type: "REFRESH_STATUS" });

  const Tooltip = ({ children, text }) => (
    <div className="relative group">
      {children}
      {collapsed && (
        <div className="absolute left-14 top-1/2 -translate-y-1/2 z-50 
          bg-gray-900 text-white text-xs font-medium px-2 py-1 rounded shadow-md
          opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          {text}
        </div>
      )}
    </div>
  );

  return (
    <>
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
        className={`fixed top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300
          ${collapsed ? 'w-20' : 'w-64'} 
          ${isOpen ? 'translate-x-0' : 'lg:translate-x-0 -translate-x-full'} 
          ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}
      >
        {/* Logo */}
        <div className={`flex items-center justify-between h-16 px-4 border-b
          ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
            <motion.div className="relative flex items-center justify-center rounded-full bg-black/5 dark:bg-white/5" style={{ height: collapsed ? 48 : 64, width: collapsed ? 48 : 64 }}>
              <img src={logoImage} alt="Logo" className={`object-contain ${collapsed ? "h-10 w-10" : "h-14 w-14"}`} />
            </motion.div>
            {!collapsed && (
              <div>
                <h2 className="text-lg font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">AGRONAVIS</h2>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Smart Agriculture</p>
              </div>
            )}
          </motion.div>

          <div className="flex items-center gap-2">
            <button onClick={onCollapse} className="hidden lg:flex p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              {collapsed ? <FiChevronRight className="w-5 h-5" /> : <FiChevronLeft className="w-5 h-5" />}
            </button>
            <button onClick={onClose} className="lg:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
              <FiX className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          <div className="px-4 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {!collapsed && "Main Navigation"}
          </div>

          {navItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Tooltip key={item.name} text={item.name}>
                <Link to={item.href} onClick={onClose} className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-md text-sm font-medium transition-all duration-200 
                  ${active ? 'bg-indigo-600 text-white shadow-md' : isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'}`}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </Link>
              </Tooltip>
            );
          })}

          {!collapsed && (
            <>
              <div className="px-4 mt-6 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Quick Actions</div>
              {quickActions.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={item.action}
                    className={`flex items-center gap-3 px-4 py-3 mx-2 w-full rounded-md text-sm font-medium transition-all duration-200 
                      ${isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate">{item.name}</span>
                  </button>
                );
              })}
            </>
          )}
        </nav>

        {/* Theme Toggle */}
        <div className={`px-4 py-3 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <button onClick={toggleDarkMode} className={`flex items-center gap-3 w-full p-2 rounded-md text-sm font-medium transition-colors
            ${isDarkMode ? 'hover:bg-gray-800 text-white' : 'hover:bg-gray-100 text-gray-700'}`}>
            {isDarkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            {!collapsed && <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>
        </div>

        {/* System Status */}
        <div className={`border-t p-4 text-sm ${isDarkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-200 bg-white'}`}>
          {!collapsed && (
            <>
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">System Status</span>
                <button onClick={refreshStatus} className="p-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  <FiRefreshCw className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {state.cameraStatus === 'online' ? <FiWifi className="w-3.5 h-3.5 text-green-500" /> : <FiWifiOff className="w-3.5 h-3.5 text-red-500" />}
                    <span>Camera</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full capitalize ${state.cameraStatus === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}`}>
                    {state.cameraStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <FiActivity className={`w-3.5 h-3.5 ${state.espStatus === 'online' ? 'text-green-500' : 'text-red-500'}`} />
                    <span>ESP32</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full capitalize ${state.espStatus === 'online' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}`}>
                    {state.espStatus}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Profile & Logout */}
        <div className={`border-t p-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          {!collapsed && (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium">
                {state.user?.name?.[0]?.toUpperCase() || <FiUser className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{state.user?.name || "User"}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{state.user?.email}</p>
              </div>
            </div>
          )}
          <div className="flex gap-2">
            <button onClick={handleLogout} className={`flex items-center justify-center gap-2 flex-1 p-2 rounded-md text-sm font-medium transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-red-400' : 'hover:bg-gray-100 text-red-600'}`}>
              <FiLogOut className="w-4 h-4" />
              {!collapsed && <span>Logout</span>}
            </button>
            <Link to="/help" className={`flex items-center justify-center gap-2 p-2 rounded-md text-sm font-medium transition-colors ${isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}>
              <FiHelpCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
