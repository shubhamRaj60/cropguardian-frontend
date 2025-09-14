import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useApp } from "../../context/AppContext.jsx";

function Layout({ children }) {
  const { state } = useApp();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);
  const [windowWidth, setWindowWidth] = React.useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [isMounted, setIsMounted] = React.useState(false);

  // Ensure we're working on client-side only
  React.useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);
  }, []);

  // Handle responsive sidebar
  React.useEffect(() => {
    if (!isMounted) return;
    
    const handleResize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
      
      // Close sidebar on mobile when resizing to larger screens
      if (width >= 1024) {
        setSidebarOpen(false);
      }
      
      // Auto-collapse sidebar on smaller screens
      if (width < 1280 && !collapsed) {
        setCollapsed(true);
      } else if (width >= 1280 && collapsed) {
        setCollapsed(false);
      }
    };
    
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [collapsed, isMounted]);

  // Apply dark mode class to HTML element
  React.useEffect(() => {
    if (!isMounted) return;
    
    const html = document.documentElement;
    if (state.isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [state.isDarkMode, isMounted]);

  // Close sidebar when route changes (mobile)
  React.useEffect(() => {
    if (windowWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [state.currentPath, windowWidth]);

  // Calculate main content margin based on sidebar state
  const getMainContentMargin = () => {
    if (windowWidth >= 1024) {
      return collapsed ? "80px" : "256px";
    }
    return sidebarOpen ? "256px" : "0";
  };

  // Handle keyboard shortcuts
  React.useEffect(() => {
    if (!isMounted) return;
    
    const handleKeyDown = (e) => {
      // Ctrl/Cmd + B to toggle sidebar
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        setSidebarOpen(prev => !prev);
      }
      
      // Ctrl/Cmd + Shift + B to toggle collapsed state
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'B') {
        e.preventDefault();
        setCollapsed(prev => !prev);
      }
      
      // Escape to close sidebar on mobile
      if (e.key === 'Escape' && windowWidth < 1024 && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen, windowWidth, isMounted]);

  // Show a simple loader while mounting to avoid SSR issues
  if (!isMounted) {
    return (
      <div className="flex items-center justify-center h-screen bg-white dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        collapsed={collapsed}
        onClose={() => setSidebarOpen(false)}
        onCollapse={() => setCollapsed(!collapsed)}
        isDarkMode={state.isDarkMode}
      />

      {/* Main content */}
      <div
        className="flex flex-col flex-1 transition-all duration-300 ease-in-out min-w-0"
        style={{ 
          marginLeft: getMainContentMargin(),
          transitionProperty: 'margin-left'
        }}
      >
        <Header
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          isDarkMode={state.isDarkMode}
          sidebarCollapsed={collapsed}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 mt-16 bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Backdrop */}
      {sidebarOpen && windowWidth < 1024 && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden transition-opacity duration-200"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default Layout;