import React, { useState } from 'react';
import { FiCamera, FiUpload, FiClock, FiActivity, FiAlertTriangle, FiCheckCircle, FiHelpCircle, FiGlobe } from 'react-icons/fi';
import { useApp } from '../context/AppContext.jsx';
import CameraFeed from '../components/detection/CameraFeed';
import ImageUpload from '../components/detection/ImageUpload';
import DetectionResult from '../components/detection/DetectionResult';
import DetectionHistory from '../components/detection/DetectionHistory';

function Detection() {
  const { state, darkMode, toggleDarkMode } = useApp(); // Assuming your AppContext provides darkMode and toggleDarkMode
  const [activeTab, setActiveTab] = useState('live');
  const [currentDetection, setCurrentDetection] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [language, setLanguage] = useState('english');

  const handleDetectionComplete = (result) => {
    setCurrentDetection(result);
    setIsAnalyzing(false);
  };

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
  };

  const tabs = [
    { id: 'live', name: language === 'hindi' ? 'लाइव कैमरा' : 'Live Camera', icon: FiCamera },
    { id: 'upload', name: language === 'hindi' ? 'तस्वीर अपलोड' : 'Upload Image', icon: FiUpload },
    { id: 'history', name: language === 'hindi' ? 'पिछले परिणाम' : 'Detection History', icon: FiClock }
  ];

  const detectionStats = [
    { 
      label: language === 'hindi' ? 'कुल जांचें' : 'Total Detections', 
      value: '156', 
      icon: FiActivity, 
      color: 'text-blue-600 dark:text-blue-400' 
    },
    { 
      label: language === 'hindi' ? 'उच्च जोखिम' : 'High Risk', 
      value: '12', 
      icon: FiAlertTriangle, 
      color: 'text-red-600 dark:text-red-400' 
    },
    { 
      label: language === 'hindi' ? 'हल हो गए' : 'Resolved', 
      value: '144', 
      icon: FiCheckCircle, 
      color: 'text-green-600 dark:text-green-400' 
    }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'english' ? 'hindi' : 'english');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header with Language Toggle */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title gradient-text">
              {language === 'hindi' ? 'रोग पहचान' : 'Disease Detection'}
            </h1>
            <p className="page-subtitle">
              {language === 'hindi' 
                ? 'AI की मदद से पौधों के स्वास्थ्य की निगरानी करें और बीमारियों का पता लगाएं' 
                : 'Monitor plant health and detect diseases using AI-powered analysis'}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              title={language === 'english' ? 'Switch to Hindi' : 'अंग्रेजी में बदलें'}
            >
              <FiGlobe className="h-5 w-5" />
              <span>{language === 'english' ? 'हिंदी' : 'English'}</span>
            </button>
            <div className="hidden md:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {language === 'hindi' ? 'कैमरा स्थिति' : 'Camera Status'}
                </p>
                <p className={`text-sm font-semibold ${
                  state.cameraStatus === 'online' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {state.cameraStatus === 'online' 
                    ? (language === 'hindi' ? 'चालू' : 'Online') 
                    : (language === 'hindi' ? 'बंद' : 'Offline')
                  }
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
                state.cameraStatus === 'online' 
                  ? 'bg-gradient-to-br from-green-500 to-green-600' 
                  : 'bg-gradient-to-br from-red-500 to-red-600'
              }`}>
                <FiCamera className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Guide Banner */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <FiHelpCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-medium text-blue-800 dark:text-blue-300">
              {language === 'hindi' ? 'कैसे उपयोग करें' : 'How to use'}
            </h3>
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              {language === 'hindi' 
                ? '1. लाइव कैमरे से तस्वीर लें या तस्वीर अपलोड करें 2. AI बीमारी का विश्लेषण करेगा 3. उपचार के सुझाव देखें'
                : '1. Capture image with live camera or upload an image 2. AI will analyze for diseases 3. View treatment suggestions'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Detection Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {detectionStats.map((stat, index) => (
          <div key={index} className="stats-card p-4 bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 font-semibold text-sm transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-b-2 border-primary-600 dark:border-primary-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Detection Area */}
            <div className="lg:col-span-2">
              {activeTab === 'live' && (
                <CameraFeed 
                  onDetection={handleDetectionComplete}
                  onStartAnalysis={handleStartAnalysis}
                  isAnalyzing={isAnalyzing}
                  language={language}
                />
              )}
              
              {activeTab === 'upload' && (
                <ImageUpload 
                  onDetection={handleDetectionComplete}
                  onStartAnalysis={handleStartAnalysis}
                  isAnalyzing={isAnalyzing}
                  language={language}
                />
              )}
              
              {activeTab === 'history' && (
                <DetectionHistory language={language} />
              )}
            </div>

            {/* Detection Results Sidebar */}
            <div className="lg:col-span-1">
              <DetectionResult 
                detection={currentDetection}
                isAnalyzing={isAnalyzing}
                language={language}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced System Status */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {language === 'hindi' ? 'सिस्टम स्थिति' : 'Detection System Status'}
          </h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {language === 'hindi' ? 'सभी प्रणालियां काम कर रही हैं' : 'All Systems Operational'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl border border-green-200 dark:border-green-800">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-3">
              <FiCamera className="h-6 w-6 text-white" />
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              {language === 'hindi' ? 'कैमरा स्थिति' : 'Camera Status'}
            </p>
            <p className={`text-lg font-bold ${
              state.cameraStatus === 'online' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {state.cameraStatus === 'online' 
                ? (language === 'hindi' ? 'चालू' : 'Online') 
                : (language === 'hindi' ? 'बंद' : 'Offline')
              }
            </p>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
              <FiActivity className="h-6 w-6 text-white" />
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              {language === 'hindi' ? 'AI मॉडल' : 'AI Model'}
            </p>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
              {language === 'hindi' ? 'सक्रिय' : 'Active'}
            </p>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl border border-primary-200 dark:border-primary-800">
            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center mx-auto mb-3">
              <FiCheckCircle className="h-6 w-6 text-white" />
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              {language === 'hindi' ? 'सटीकता' : 'Accuracy'}
            </p>
            <p className="text-lg font-bold text-primary-600 dark:text-primary-400">{state.analytics.accuracy}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detection;