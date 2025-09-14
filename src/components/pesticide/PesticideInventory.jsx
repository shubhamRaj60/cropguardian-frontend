import React, { useState } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiPackage, FiAlertTriangle, FiSearch, FiX, FiInfo } from 'react-icons/fi'
import { useApp } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

function PesticideInventory() {
  const { state } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [editingPesticide, setEditingPesticide] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [newPesticide, setNewPesticide] = useState({
    name: '',
    type: 'fungicide',
    remaining: 0,
    capacity: 0,
    expiryDate: '',
    supplier: ''
  })
  const [formErrors, setFormErrors] = useState({})

  const validateForm = () => {
    const errors = {}
    
    if (!newPesticide.name.trim()) {
      errors.name = 'Pesticide name is required'
    }
    
    if (!newPesticide.capacity || newPesticide.capacity <= 0) {
      errors.capacity = 'Capacity must be greater than 0'
    }
    
    if (newPesticide.remaining < 0) {
      errors.remaining = 'Remaining amount cannot be negative'
    }
    
    if (newPesticide.remaining > newPesticide.capacity) {
      errors.remaining = 'Remaining amount cannot exceed capacity'
    }
    
    if (newPesticide.expiryDate) {
      const today = new Date().toISOString().split('T')[0]
      if (newPesticide.expiryDate < today) {
        errors.expiryDate = 'Expiry date cannot be in the past'
      }
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleAddPesticide = () => {
    if (!validateForm()) {
      toast.error('Please fix the form errors')
      return
    }

    const pesticide = {
      id: Date.now(),
      ...newPesticide,
      remaining: newPesticide.remaining || newPesticide.capacity
    }

    // In a real app, this would update the backend
    toast.success(`Pesticide ${editingPesticide ? 'updated' : 'added'} successfully`)
    resetForm()
  }

  const handleEditPesticide = (pesticide) => {
    setEditingPesticide(pesticide)
    setNewPesticide({...pesticide})
    setShowModal(true)
  }

  const handleDeletePesticide = (pesticide) => {
    if (window.confirm(`Are you sure you want to delete ${pesticide.name}? This action cannot be undone.`)) {
      toast.success('Pesticide deleted successfully')
    }
  }

  const resetForm = () => {
    setShowModal(false)
    setEditingPesticide(null)
    setNewPesticide({
      name: '',
      type: 'fungicide',
      remaining: 0,
      capacity: 0,
      expiryDate: '',
      supplier: ''
    })
    setFormErrors({})
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'fungicide':
        return 'text-blue-600 bg-blue-100'
      case 'insecticide':
        return 'text-green-600 bg-green-100'
      case 'herbicide':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getLevelColor = (remaining, capacity) => {
    const percentage = (remaining / capacity) * 100
    if (percentage > 50) return 'text-green-600'
    if (percentage > 20) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getLevelBgColor = (remaining, capacity) => {
    const percentage = (remaining / capacity) * 100
    if (percentage > 50) return 'bg-green-100'
    if (percentage > 20) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  // Filter pesticides based on search term and type filter
  const filteredPesticides = state.pesticideTypes.filter(pesticide => {
    const matchesSearch = pesticide.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || pesticide.type === filterType
    return matchesSearch && matchesType
  })

  // Get low stock pesticides (less than 20%)
  const lowStockPesticides = state.pesticideTypes.filter(p => (p.remaining / p.capacity) < 0.2)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium text-gray-900">Pesticide Inventory</h3>
          <p className="text-sm text-gray-500 mt-1">Manage your pesticide stock and track usage</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center space-x-2 self-start sm:self-auto"
        >
          <FiPlus className="h-4 w-4" />
          <span>Add Pesticide</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search pesticides..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FiX className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="w-full md:w-48">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="input-field"
          >
            <option value="all">All Types</option>
            <option value="fungicide">Fungicide</option>
            <option value="insecticide">Insecticide</option>
            <option value="herbicide">Herbicide</option>
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 bg-blue-50 border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-800">Total Pesticides</p>
              <p className="text-2xl font-bold text-blue-900">{state.pesticideTypes.length}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <FiPackage className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4 bg-yellow-50 border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-yellow-800">Low Stock Items</p>
              <p className="text-2xl font-bold text-yellow-900">{lowStockPesticides.length}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <FiAlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="card p-4 bg-green-50 border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-800">In Good Standing</p>
              <p className="text-2xl font-bold text-green-900">
                {state.pesticideTypes.length - lowStockPesticides.length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <FiInfo className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory List */}
      <div className="card">
        <div className="space-y-4">
          {filteredPesticides.length > 0 ? (
            filteredPesticides.map((pesticide) => (
              <div key={pesticide.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-lg ${getLevelBgColor(pesticide.remaining, pesticide.capacity)}`}>
                      <FiPackage className={`h-6 w-6 ${getLevelColor(pesticide.remaining, pesticide.capacity)}`} />
                    </div>
                    
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">{pesticide.name}</h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(pesticide.type)}`}>
                          {pesticide.type}
                        </span>
                        {pesticide.supplier && (
                          <span className="text-sm text-gray-500">
                            Supplier: {pesticide.supplier}
                          </span>
                        )}
                        {pesticide.expiryDate && (
                          <span className="text-sm text-gray-500">
                            Expires: {new Date(pesticide.expiryDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {/* Level Indicator */}
                    <div className="text-center hidden sm:block">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getLevelBgColor(pesticide.remaining, pesticide.capacity)}`}>
                        <span className={`text-lg font-bold ${getLevelColor(pesticide.remaining, pesticide.capacity)}`}>
                          {Math.round((pesticide.remaining / pesticide.capacity) * 100)}%
                        </span>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditPesticide(pesticide)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Edit pesticide"
                      >
                        <FiEdit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePesticide(pesticide)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete pesticide"
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-sm text-gray-500 mb-1">
                    <span>{pesticide.remaining}L remaining</span>
                    <span>{pesticide.capacity}L capacity</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        (pesticide.remaining / pesticide.capacity) > 0.5 ? 'bg-green-500' :
                        (pesticide.remaining / pesticide.capacity) > 0.2 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${(pesticide.remaining / pesticide.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <FiPackage className="h-12 w-12 text-gray-300 mx-auto" />
              <p className="mt-2 text-gray-500">No pesticides found</p>
              <p className="text-sm text-gray-400">
                {searchTerm || filterType !== 'all' 
                  ? 'Try adjusting your search or filter' 
                  : 'Get started by adding your first pesticide'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockPesticides.length > 0 && (
        <div className="card border-red-200">
          <h4 className="text-lg font-medium text-red-800 mb-4 flex items-center">
            <FiAlertTriangle className="h-5 w-5 mr-2" />
            Stock Alerts
          </h4>
          <div className="space-y-3">
            {lowStockPesticides.map((pesticide) => (
              <div key={pesticide.id} className="flex items-center space-x-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <FiAlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-red-800">
                    Low stock: {pesticide.name}
                  </p>
                  <p className="text-sm text-red-600">
                    Only {pesticide.remaining}L remaining ({Math.round((pesticide.remaining / pesticide.capacity) * 100)}%)
                  </p>
                </div>
                <button
                  onClick={() => handleEditPesticide(pesticide)}
                  className="text-sm font-medium text-red-700 hover:text-red-900 transition-colors"
                >
                  Restock
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">
                {editingPesticide ? 'Edit Pesticide' : 'Add New Pesticide'}
              </h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pesticide Name *
                  </label>
                  <input
                    type="text"
                    value={newPesticide.name}
                    onChange={(e) => setNewPesticide(prev => ({ ...prev, name: e.target.value }))}
                    className={`input-field ${formErrors.name ? 'border-red-500' : ''}`}
                    placeholder="Enter pesticide name"
                  />
                  {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type *
                  </label>
                  <select
                    value={newPesticide.type}
                    onChange={(e) => setNewPesticide(prev => ({ ...prev, type: e.target.value }))}
                    className="input-field"
                  >
                    <option value="fungicide">Fungicide</option>
                    <option value="insecticide">Insecticide</option>
                    <option value="herbicide">Herbicide</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Capacity (L) *
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={newPesticide.capacity}
                      onChange={(e) => setNewPesticide(prev => ({ ...prev, capacity: parseFloat(e.target.value) }))}
                      className={`input-field ${formErrors.capacity ? 'border-red-500' : ''}`}
                      placeholder="Enter capacity"
                    />
                    {formErrors.capacity && <p className="text-red-500 text-xs mt-1">{formErrors.capacity}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Remaining (L)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={newPesticide.remaining}
                      onChange={(e) => setNewPesticide(prev => ({ ...prev, remaining: parseFloat(e.target.value) }))}
                      className={`input-field ${formErrors.remaining ? 'border-red-500' : ''}`}
                      placeholder="Enter remaining amount"
                    />
                    {formErrors.remaining && <p className="text-red-500 text-xs mt-1">{formErrors.remaining}</p>}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    value={newPesticide.expiryDate}
                    onChange={(e) => setNewPesticide(prev => ({ ...prev, expiryDate: e.target.value }))}
                    className={`input-field ${formErrors.expiryDate ? 'border-red-500' : ''}`}
                  />
                  {formErrors.expiryDate && <p className="text-red-500 text-xs mt-1">{formErrors.expiryDate}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Supplier
                  </label>
                  <input
                    type="text"
                    value={newPesticide.supplier}
                    onChange={(e) => setNewPesticide(prev => ({ ...prev, supplier: e.target.value }))}
                    className="input-field"
                    placeholder="Enter supplier name"
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddPesticide}
                  className="btn-primary"
                >
                  {editingPesticide ? 'Update' : 'Add'} Pesticide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PesticideInventory