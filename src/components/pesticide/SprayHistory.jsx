import React, { useState, useEffect } from 'react';
import { FiCalendar, FiFilter, FiDownload, FiEye, FiDroplet, FiTarget } from 'react-icons/fi';
import { formatDistanceToNow, format } from 'date-fns';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function SprayHistory() {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [selectedSpray, setSelectedSpray] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Mock spray history data
  const mockHistory = [
    {
      id: 1,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: 8,
      pesticide: 'Fungicide A',
      location: 'Field A - Section 3',
      disease: 'Leaf Blight',
      amount: 2.5,
      status: 'completed',
      type: 'automatic',
      coverage: 95,
      efficiency: 92,
      notes: 'Successful application with optimal weather conditions'
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      duration: 5,
      pesticide: 'Insecticide B',
      location: 'Field B - Section 1',
      disease: 'Aphid Infestation',
      amount: 1.8,
      status: 'completed',
      type: 'manual',
      coverage: 88,
      efficiency: 85,
      notes: 'Manual spray to target specific affected areas'
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      duration: 12,
      pesticide: 'Fungicide A',
      location: 'Field A - Section 2',
      disease: 'Powdery Mildew',
      amount: 3.2,
      status: 'completed',
      type: 'automatic',
      coverage: 97,
      efficiency: 94,
      notes: 'Preventative treatment before expected rainfall'
    },
    {
      id: 4,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      duration: 6,
      pesticide: 'Herbicide C',
      location: 'Field C - Section 1',
      disease: 'Weed Growth',
      amount: 2.1,
      status: 'completed',
      type: 'manual',
      coverage: 90,
      efficiency: 87,
      notes: 'Spot treatment for invasive weeds'
    },
    {
      id: 5,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      duration: 10,
      pesticide: 'Fungicide A',
      location: 'Field A - Section 1',
      disease: 'Rust',
      amount: 2.8,
      status: 'completed',
      type: 'automatic',
      coverage: 96,
      efficiency: 93,
      notes: 'Standard treatment following disease detection'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-800 bg-green-100';
      case 'failed':
        return 'text-red-800 bg-red-100';
      case 'cancelled':
        return 'text-yellow-800 bg-yellow-100';
      default:
        return 'text-gray-800 bg-gray-100';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'automatic':
        return 'text-blue-800 bg-blue-100';
      case 'manual':
        return 'text-purple-800 bg-purple-100';
      default:
        return 'text-gray-800 bg-gray-100';
    }
  };

  const filteredHistory = mockHistory.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'automatic') return item.type === 'automatic';
    if (filter === 'manual') return item.type === 'manual';
    if (filter === 'today') {
      const today = new Date();
      return item.timestamp.toDateString() === today.toDateString();
    }
    return true;
  });

  const sortedHistory = [...filteredHistory].sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.timestamp) - new Date(a.timestamp);
    if (sortBy === 'duration') return b.duration - a.duration;
    if (sortBy === 'amount') return b.amount - a.amount;
    return 0;
  });

  const totalSprays = mockHistory.length;
  const totalAmount = mockHistory.reduce((sum, item) => sum + item.amount, 0);
  const averageDuration = mockHistory.reduce((sum, item) => sum + item.duration, 0) / mockHistory.length;
  const automaticSprays = mockHistory.filter(item => item.type === 'automatic').length;
  const manualSprays = mockHistory.filter(item => item.type === 'manual').length;

  // Chart data for usage trends
  const usageData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Fungicide Usage (L)',
        data: [12, 19, 15, 24, 18, 22, 17],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Insecticide Usage (L)',
        data: [8, 12, 6, 10, 15, 12, 14],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const sprayTypeData = {
    labels: ['Automatic', 'Manual'],
    datasets: [
      {
        label: 'Spray Types',
        data: [automaticSprays, manualSprays],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(139, 92, 246)',
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  const openDetails = (spray) => {
    setSelectedSpray(spray);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Spray History Dashboard</h1>
          <p className="text-lg text-gray-600">Monitor and analyze pesticide application history</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center">
            <div className="rounded-full bg-blue-100 p-3 mr-4">
              <FiDroplet className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Sprays</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalSprays}</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center">
            <div className="rounded-full bg-green-100 p-3 mr-4">
              <FiDroplet className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Amount Used</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalAmount.toFixed(1)}L</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center">
            <div className="rounded-full bg-purple-100 p-3 mr-4">
              <FiTarget className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Average Duration</p>
              <h3 className="text-2xl font-bold text-gray-900">{averageDuration.toFixed(1)}s</h3>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center">
            <div className="rounded-full bg-orange-100 p-3 mr-4">
              <FiCalendar className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Automatic Sprays</p>
              <h3 className="text-2xl font-bold text-gray-900">{automaticSprays}</h3>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Spray History</h3>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg flex items-center space-x-2 transition duration-150 ease-in-out">
              <FiDownload className="h-4 w-4" />
              <span>Export Report</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <FiFilter className="h-5 w-5 text-gray-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Sprays</option>
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
                <option value="today">Today</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <FiCalendar className="h-5 w-5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="recent">Most Recent</option>
                <option value="duration">Longest Duration</option>
                <option value="amount">Highest Amount</option>
              </select>
            </div>
          </div>

          {/* History List */}
          <div className="space-y-4">
            {sortedHistory.map((spray) => (
              <div key={spray.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <FiDroplet className="h-6 w-6 text-blue-600" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-3 flex-wrap">
                        <h4 className="text-lg font-semibold text-gray-900">{spray.pesticide}</h4>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getTypeColor(spray.type)}`}>
                          {spray.type}
                        </span>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(spray.status)}`}>
                          {spray.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                        <div>
                          <span className="font-medium text-gray-500">Disease:</span> {spray.disease}
                        </div>
                        <div>
                          <span className="font-medium text-gray-500">Location:</span> {spray.location}
                        </div>
                        <div>
                          <span className="font-medium text-gray-500">Duration:</span> {spray.duration}s
                        </div>
                        <div>
                          <span className="font-medium text-gray-500">Amount:</span> {spray.amount}L
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <p className="text-sm text-gray-500">
                          {formatDistanceToNow(spray.timestamp, { addSuffix: true })} • {format(spray.timestamp, 'MMM dd, yyyy HH:mm')}
                        </p>
                        <button 
                          onClick={() => openDetails(spray)}
                          className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center space-x-1 transition duration-150 ease-in-out"
                        >
                          <FiEye className="h-4 w-4" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Usage Trends</h4>
            <div className="h-72">
              <Line data={usageData} options={chartOptions} />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Spray Type Distribution</h4>
            <div className="h-72">
              <Bar data={sprayTypeData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Spray Details */}
      {modalOpen && selectedSpray && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Spray Details</h3>
                <button 
                  onClick={() => setModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  &times;
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FiDroplet className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold">{selectedSpray.pesticide}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(selectedSpray.type)}`}>
                    {selectedSpray.type}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Disease</p>
                    <p className="font-medium">{selectedSpray.disease}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium">{selectedSpray.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">{selectedSpray.duration}s</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Amount</p>
                    <p className="font-medium">{selectedSpray.amount}L</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Coverage</p>
                    <p className="font-medium">{selectedSpray.coverage}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Efficiency</p>
                    <p className="font-medium">{selectedSpray.efficiency}%</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Timestamp</p>
                  <p className="font-medium">
                    {format(selectedSpray.timestamp, 'MMM dd, yyyy HH:mm')}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500">Notes</p>
                  <p className="font-medium">{selectedSpray.notes}</p>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setModalOpen(false)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150 ease-in-out"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SprayHistory;