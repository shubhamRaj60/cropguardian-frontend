import React from "react";
import { 
  FiMenu, 
  FiBell, 
  FiUser, 
  FiShield, 
  FiSettings, 
  FiLogOut, 
  FiMoon,
  FiSun,
  FiSearch,
  FiPlus,
  FiMessageSquare,
  FiGlobe,
  FiBookmark,
  FiHelpCircle
} from "react-icons/fi";
import { useApp } from "../../context/AppContext.jsx";
import { Link, useLocation } from "react-router-dom";

function Header({ onMenuClick, isDarkMode }) {
  const { state, dispatch } = useApp();
  const location = useLocation();
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [showSearch, setShowSearch] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const userMenuRef = React.useRef(null);
  const notificationRef = React.useRef(null);
  const searchRef = React.useRef(null);

  // Generate page title from current path
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "Dashboard";
    if (path === "/detection") return "Disease Detection";
    if (path === "/pesticide") return "Pesticide Management";
    if (path === "/analytics") return "Analytics";
    if (path === "/settings") return "Settings";
    return "CropGuardian";
  };

  // Handle clicks outside of menus and keyboard navigation
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }
    }

    function handleKeyPress(event) {
      if (event.key === "Escape") {
        setShowUserMenu(false);
        setShowNotifications(false);
        setShowSearch(false);
      }
      // Ctrl+K for search shortcut
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setShowSearch(true);
        setTimeout(() => {
          document.getElementById("search-input")?.focus();
        }, 100);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);

  const toggleDarkMode = () => {
    dispatch({ type: "TOGGLE_DARK_MODE" });
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality here
    console.log("Searching for:", searchQuery);
    setShowSearch(false);
    setSearchQuery("");
  };

  return (
    <header
      role="banner"
      className={`${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } 
      fixed top-0 left-0 right-0 z-40 shadow-md transition-colors duration-200`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={onMenuClick}
              aria-label="Open menu"
            >
              <FiMenu className="w-6 h-6" />
            </button>
            
            {/* Page Title */}
            <div className="hidden md:block">
              <h1 className="text-xl font-semibold">{getPageTitle()}</h1>
            </div>
          </div>

          {/* Center Section - Search Bar (visible on medium screens and up) */}
          <div className="flex-1 max-w-2xl mx-4 hidden md:block">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search crops, diseases, treatments..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-gray-100 dark:bg-gray-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-300 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                onClick={() => setShowSearch(true)}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <kbd className="inline-flex items-center px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-xs font-sans text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700">
                  Ctrl+K
                </kbd>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Mobile Search Button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setShowSearch(true)}
              aria-label="Search"
            >
              <FiSearch className="w-5 h-5" />
            </button>

            {/* Quick Actions */}
            <div className="hidden lg:flex items-center gap-2">
              <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <FiPlus className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <FiMessageSquare className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <FiBookmark className="w-5 h-5" />
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {isDarkMode ? (
                <FiSun className="w-5 h-5" title="Switch to light mode" />
              ) : (
                <FiMoon className="w-5 h-5" title="Switch to dark mode" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                aria-label={`Notifications ${state.notifications?.length || 0}`}
                aria-expanded={showNotifications}
                className="relative p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <FiBell className="w-5 h-5" />
                {state.notifications?.length > 0 && (
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center animate-pulse"
                    role="status"
                    aria-label={`${state.notifications.length} notifications`}
                  >
                    {state.notifications.length}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="font-semibold">Notifications</h3>
                    <button className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
                      Mark all as read
                    </button>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {state.notifications?.length > 0 ? (
                      state.notifications.map((notification, index) => (
                        <div
                          key={index}
                          className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-full ${notification.type === 'alert' ? 'bg-red-100 dark:bg-red-900/20 text-red-500' : 'bg-blue-100 dark:bg-blue-900/20 text-blue-500'}`}>
                              {notification.type === 'alert' ? (
                                <FiShield className="w-4 h-4" />
                              ) : (
                                <FiHelpCircle className="w-4 h-4" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm">{notification.message}</p>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {notification.time}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                        <FiBell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>No notifications yet</p>
                      </div>
                    )}
                  </div>
                  <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
                    <Link
                      to="/notifications"
                      className="block text-center text-sm text-primary-600 dark:text-primary-400 hover:underline"
                      onClick={() => setShowNotifications(false)}
                    >
                      View all notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                aria-label="User menu"
                aria-expanded={showUserMenu}
                aria-haspopup="true"
                className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-medium">
                  {state.user?.name?.[0]?.toUpperCase() || <FiUser className="w-5 h-5" aria-hidden="true" />}
                </div>
                <span className="hidden md:block text-sm font-medium max-w-xs truncate">
                  {state.user?.name || "User"}
                </span>
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                    <p className="font-semibold">{state.user?.name || "User"}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{state.user?.email}</p>
                  </div>
                  <div className="py-2">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <FiUser className="w-4 h-4" />
                      Your Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <FiSettings className="w-4 h-4" />
                      Settings
                    </Link>
                    <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors w-full text-left">
                      <FiGlobe className="w-4 h-4" />
                      Language
                    </button>
                  </div>
                  <div className="py-2 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors w-full text-left"
                    >
                      <FiLogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden" onClick={() => setShowSearch(false)}>
          <div className="absolute top-0 left-0 right-0 bg-white dark:bg-gray-800 p-4 shadow-md" onClick={e => e.stopPropagation()}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="search-input"
                type="text"
                placeholder="Search crops, diseases, treatments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-gray-100 dark:bg-gray-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 dark:focus:placeholder-gray-300 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                autoFocus
              />
              <button
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowSearch(false)}
                aria-label="Close search"
              >
                <FiLogOut className="h-5 w-5 text-gray-400 rotate-180" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;