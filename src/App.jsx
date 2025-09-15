import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext.jsx';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Detection from './pages/Detection';
import Pesticide from './pages/Pesticide';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import EmergencyButton from './components/pesticide/EmergencyStopButton.jsx';


// A helper component to protect routes
function ProtectedRoute({ isAuth, children }) {
  if (!isAuth) {
    // If not authenticated, redirect to the login page
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(true); // Your auth logic

  return (
    <AppProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="App">
          <Toaster position="top-right" />
          
          <Routes>
            {/* Public Login Route */}
            <Route 
              path="/login" 
              element={<Login onLogin={() => setIsAuthenticated(true)} />} 
            />

            {/* Protected Routes */}
            <Route
              path="/*" // This will match all other routes
              element={
                <ProtectedRoute isAuth={isAuthenticated}>
                  <Layout>
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/detection" element={<Detection />} />
                      <Route path="/pesticide" element={<Pesticide />} />
                      <Route path="/analytics" element={<Analytics />} />
                      <Route path="/settings" element={<Settings />} />
                      {/* Redirect root path to dashboard */}
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;