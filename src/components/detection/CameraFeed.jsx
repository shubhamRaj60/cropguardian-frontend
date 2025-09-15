import React, { useState, useRef, useEffect } from 'react';
import { FiPlay, FiPause, FiCamera, FiWifi, FiWifiOff, FiRefreshCw, FiVideo, FiVideoOff, FiZoomIn, FiZoomOut, FiSun, FiMoon } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext.jsx';

function CameraFeed({ onDetection, onStartAnalysis, isAnalyzing }) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamError, setStreamError] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [streamStats, setStreamStats] = useState({
    fps: 0,
    resolution: '640x480',
    bitrate: 0,
    latency: 0
  });

  const { state, actions } = useApp();
  const { isDarkMode } = state; // Correctly get isDarkMode from global state

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamInterval = useRef(null);
  const statsInterval = useRef(null);

  // Toggle dark mode using global state
  const toggleDarkMode = () => {
    actions.toggleDarkMode();
  };

  // REMOVED THE UNNECESSARY USEEFFECT. YOUR AppProvider ALREADY HANDLES THIS.
  // The global state is correctly being applied to the document.documentElement class in your AppProvider file.

  // Simulate camera connection process
  const simulateConnection = () => {
    setConnectionStatus('connecting');
    
    setTimeout(() => {
      if (Math.random() > 0.1) {
        setIsStreaming(true);
        setConnectionStatus('connected');
        setStreamError(false);
        toast.success('Camera connected successfully');
        simulateStreamStats();
      } else {
        setConnectionStatus('disconnected');
        setStreamError(true);
        toast.error('Failed to connect to camera');
      }
    }, 2000);
  };

  // Simulate stream statistics
  const simulateStreamStats = () => {
    if (statsInterval.current) clearInterval(statsInterval.current);
    
    statsInterval.current = setInterval(() => {
      setStreamStats({
        fps: Math.floor(25 + Math.random() * 10),
        resolution: '640x480',
        bitrate: Math.floor(800 + Math.random() * 400),
        latency: Math.floor(40 + Math.random() * 100)
      });
    }, 3000);
  };

  // Simulate camera stream
  useEffect(() => {
    if (isStreaming && !streamError) {
      if (streamInterval.current) clearInterval(streamInterval.current);
      
      streamInterval.current = setInterval(() => {
        if (Math.random() > 0.95 && !isAnalyzing) {
          simulateDetection();
        }
      }, 2000);

      return () => {
        if (streamInterval.current) clearInterval(streamInterval.current);
        if (statsInterval.current) clearInterval(statsInterval.current);
      };
    }
  }, [isStreaming, streamError, isAnalyzing]);

  const startStream = () => {
    simulateConnection();
  };

  const stopStream = () => {
    setIsStreaming(false);
    setConnectionStatus('disconnected');
    setStreamError(false);
    
    if (streamInterval.current) clearInterval(streamInterval.current);
    if (statsInterval.current) clearInterval(statsInterval.current);
    
    toast.info('Camera stream stopped');
  };

  const reconnectStream = () => {
    stopStream();
    setTimeout(() => {
      startStream();
    }, 1000);
  };

  const captureImage = () => {
    if (!isStreaming) {
      toast.error('Please start the camera stream first');
      return;
    }

    if (isAnalyzing) {
      toast('Analysis in progress...', { icon: '⏳' });
      return;
    }

    onStartAnalysis();
    
    // Add visual feedback for capture
    toast.success('Image captured! Analyzing...');
    
    // Simulate image capture and analysis
    setTimeout(() => {
      const mockResult = {
        id: Date.now(),
        disease: 'Leaf Blight',
        confidence: 0.87,
        severity: 'high',
        timestamp: new Date().toISOString(),
        location: 'Field A - Section 3',
        image: '/api/placeholder/400/300',
        recommendations: [
          'Apply fungicide immediately',
          'Increase air circulation',
          'Monitor affected area closely'
        ]
      };
      onDetection(mockResult);
    }, 3000);
  };

  const simulateDetection = () => {
    const diseases = ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Anthracnose', 'Bacterial Spot'];
    const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
    const confidence = 0.6 + Math.random() * 0.4;
    
    const mockResult = {
      id: Date.now(),
      disease: randomDisease,
      confidence: confidence,
      severity: confidence > 0.8 ? 'high' : confidence > 0.6 ? 'medium' : 'low',
      timestamp: new Date().toISOString(),
      location: 'Field A - Section 3',
      image: '/api/placeholder/400/300',
      recommendations: [
        'Apply appropriate pesticide',
        'Monitor plant health',
        'Check surrounding plants'
      ]
    };
    
    onDetection(mockResult);
    toast(`Disease detected: ${randomDisease}`, { 
      icon: confidence > 0.7 ? '⚠️' : 'ℹ️' 
    });
  };

  const increaseZoom = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const decreaseZoom = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 1));
  };

  const getStatusColor = () => {
    switch(connectionStatus) {
      case 'connected': return 'text-green-600 dark:text-green-400';
      case 'connecting': return 'text-yellow-600 dark:text-yellow-400';
      case 'disconnected': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-400 dark:text-gray-500';
    }
  };

  const getStatusIcon = () => {
    switch(connectionStatus) {
      case 'connected': return <FiWifi className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'connecting': return <FiRefreshCw className="h-5 w-5 text-yellow-600 dark:text-yellow-400 animate-spin" />;
      case 'disconnected': return <FiWifiOff className="h-5 w-5 text-red-600 dark:text-red-400" />;
      default: return <FiWifiOff className="h-5 w-5 text-gray-400 dark:text-gray-500" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-5 transition-colors duration-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">Live Camera Feed</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Real-time monitoring with ESP32-CAM</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
          </button>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span className={`text-sm font-medium ${getStatusColor()}`}>
              {connectionStatus.charAt(0).toUpperCase() + connectionStatus.slice(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Camera View */}
      <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-4 border border-gray-200 dark:border-gray-700">
        {isStreaming ? (
          <div 
            className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden"
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'center' }}
          >
            <div className="text-center text-white relative">
              {/* Simulated camera overlay */}
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs">REC</span>
              </div>
              
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <FiCamera className="h-8 w-8" />
              </div>
              <p className="text-lg font-medium">Live Stream Active</p>
              <p className="text-sm text-gray-300">ESP32 Camera - Field A</p>
              
              {/* Zoom indicator */}
              <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                {zoomLevel}x zoom
              </div>
            </div>
          </div>
        ) : (
          <div className="aspect-video bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <FiCamera className="h-12 w-12 mx-auto mb-2" />
              <p>Camera feed not active</p>
              {streamError && (
                <p className="text-sm text-red-500 dark:text-red-400 mt-2">Connection failed. Try again.</p>
              )}
            </div>
          </div>
        )}
        
        {/* Overlay for analysis */}
        {isAnalyzing && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-lg font-medium">Analyzing Image...</p>
              <p className="text-sm text-gray-300">Detecting plant diseases</p>
              <div className="mt-4 w-64 h-1 bg-gray-600 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full transition-all duration-3000"
                  style={{ width: '75%' }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Zoom controls */}
        {isStreaming && !isAnalyzing && (
          <div className="absolute bottom-4 left-4 flex space-x-2">
            <button
              onClick={decreaseZoom}
              disabled={zoomLevel <= 1}
              className="p-2 bg-black bg-opacity-50 text-white rounded disabled:opacity-30 transition-opacity"
            >
              <FiZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={increaseZoom}
              disabled={zoomLevel >= 3}
              className="p-2 bg-black bg-opacity-50 text-white rounded disabled:opacity-30 transition-opacity"
            >
              <FiZoomIn className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {!isStreaming ? (
            <button
              onClick={startStream}
              className="btn-primary flex items-center space-x-2 dark:bg-blue-600 dark:hover:bg-blue-700"
              disabled={connectionStatus === 'connecting'}
            >
              {connectionStatus === 'connecting' ? (
                <FiRefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <FiPlay className="h-4 w-4" />
              )}
              <span>{connectionStatus === 'connecting' ? 'Connecting...' : 'Start Stream'}</span>
            </button>
          ) : (
            <button
              onClick={stopStream}
              className="btn-secondary flex items-center space-x-2 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              <FiPause className="h-4 w-4" />
              <span>Stop Stream</span>
            </button>
          )}
          
          <button
            onClick={captureImage}
            disabled={!isStreaming || isAnalyzing}
            className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            <FiCamera className="h-4 w-4" />
            <span>Capture & Analyze</span>
          </button>

          {isStreaming && (
            <button
              onClick={reconnectStream}
              className="btn-secondary flex items-center space-x-2 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              <FiRefreshCw className="h-4 w-4" />
              <span>Reconnect</span>
            </button>
          )}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          {isStreaming ? `ESP32-CAM • ${streamStats.fps}fps` : 'Camera offline'}
        </div>
      </div>

      {/* Stream Info */}
      {isStreaming && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Stream Information</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-gray-400">Resolution:</span>
              <span className="ml-2 font-medium dark:text-white">{streamStats.resolution}</span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">FPS:</span>
              <span className="ml-2 font-medium dark:text-white">{streamStats.fps}</span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Bitrate:</span>
              <span className="ml-2 font-medium dark:text-white">{streamStats.bitrate}kbps</span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-gray-400">Latency:</span>
              <span className="ml-2 font-medium dark:text-white">{streamStats.latency}ms</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CameraFeed;