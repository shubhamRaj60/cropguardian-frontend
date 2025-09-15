import React, { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiX, FiRefreshCcw, FiDroplet } from 'react-icons/fi'
import EmergencyStopButton from './EmergencyStopButton.jsx'
import { useApp } from '../../context/AppContext.jsx'
import toast from 'react-hot-toast'

function PesticideInventory() {
  const { state, actions } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [editingPesticide, setEditingPesticide] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [newPesticide, setNewPesticide] = useState({
    name: '',
    type: 'fungicide',
    remaining: 0,
    capacity: 100,
    expiryDate: '',
    supplier: ''
  })
  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    if (showModal) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'auto'
  }, [showModal])

  const validateForm = () => {
    const errors = {}
    if (!newPesticide.name.trim()) errors.name = 'Pesticide name is required'
    if (!newPesticide.capacity || newPesticide.capacity <= 0) errors.capacity = 'Capacity must be > 0'
    if (newPesticide.remaining < 0) errors.remaining = 'Remaining cannot be negative'
    if (newPesticide.remaining > newPesticide.capacity) errors.remaining = 'Remaining cannot exceed capacity'
    if (newPesticide.expiryDate) {
      const today = new Date().toISOString().split('T')[0]
      if (newPesticide.expiryDate < today) errors.expiryDate = 'Expiry date cannot be past'
    }
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitPesticide = () => {
    if (!validateForm()) {
      toast.error('Fix the errors first!')
      return
    }

    if (editingPesticide) {
      actions.updatePesticide(editingPesticide.id, newPesticide)
      toast.success('Pesticide updated successfully!')
    } else {
      const newId = Date.now()
      const pesticide = { ...newPesticide, id: newId, remaining: newPesticide.remaining || newPesticide.capacity }
      actions.addPesticide(pesticide)
      toast.success('Pesticide added successfully!')
    }
    resetForm()
  }

  const handleEditPesticide = (pesticide) => {
    setEditingPesticide(pesticide)
    setNewPesticide({ ...pesticide })
    setShowModal(true)
  }

  const handleDeletePesticide = (pesticide) => {
    if (window.confirm(`Delete ${pesticide.name}? This cannot be undone.`)) {
      actions.removePesticide(pesticide.id)
      toast.success('Deleted successfully!')
    }
  }

  const resetForm = () => {
    setShowModal(false)
    setEditingPesticide(null)
    setNewPesticide({ name: '', type: 'fungicide', remaining: 0, capacity: 100, expiryDate: '', supplier: '' })
    setFormErrors({})
  }

  const handleSystemReset = () => {
    actions.resetSystem()
    toast.success('System reset successfully!')
  }

  const handleManualRefill = () => {
    // refill tank and also refill first pesticide to full if exists
    actions.refillTank()
    if (state.pesticideTypes && state.pesticideTypes.length > 0) {
      const p = state.pesticideTypes[0]
      actions.updatePesticide(p.id, { remaining: p.capacity || 100 })
    }
    toast.success('Manual refill done!')
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'fungicide': return 'text-blue-800 dark:text-blue-300 bg-blue-100 dark:bg-blue-900'
      case 'insecticide': return 'text-green-800 dark:text-green-300 bg-green-100 dark:bg-green-900'
      case 'herbicide': return 'text-red-800 dark:text-red-300 bg-red-100 dark:bg-red-900'
      default: return 'text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-800'
    }
  }

  const getLevelColor = (remaining, capacity) => {
    const percentage = (remaining / (capacity || 1)) * 100
    if (percentage > 50) return 'text-green-700 dark:text-green-400'
    if (percentage > 20) return 'text-yellow-700 dark:text-yellow-400'
    return 'text-red-700 dark:text-red-400'
  }

  const filteredPesticides = (state.pesticideTypes || []).filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterType === 'all' || p.type === filterType)
  )

  return (
    <div className="space-y-6 px-4 py-4 text-gray-900 dark:text-gray-100">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Pesticide Inventory</h2>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowModal(true)} className="flex items-center px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-500">
            <FiPlus className="mr-2" /> Add Pesticide
          </button>
          <EmergencyStopButton />
        </div>
      </div>

      {/* Emergency Controls small card */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4">
        <h3 className="text-lg font-semibold mb-3">Emergency Controls</h3>
        <div className="flex gap-3">
          <button onClick={handleSystemReset} className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded flex items-center gap-2">
            <FiRefreshCcw /> System Reset
          </button>
          <button onClick={handleManualRefill} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded flex items-center gap-2">
            <FiDroplet /> Manual Refill
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <input type="text" placeholder="Search by name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="px-3 py-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">All Types</option>
          <option value="fungicide">Fungicide</option>
          <option value="insecticide">Insecticide</option>
          <option value="herbicide">Herbicide</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-200 dark:bg-gray-900">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Remaining</th>
              <th className="px-4 py-2">Capacity</th>
              <th className="px-4 py-2">Expiry</th>
              <th className="px-4 py-2">Supplier</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPesticides.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500 dark:text-gray-400">No pesticides found</td>
              </tr>
            )}
            {filteredPesticides.map((p, i) => (
              <tr key={p.id} className={`${i % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-700'} border-b dark:border-gray-600`}>
                <td className="px-4 py-2">{p.name}</td>
                <td className={`px-4 py-2 text-center font-semibold rounded-full ${getTypeColor(p.type)}`}>{p.type}</td>
                <td className={`px-4 py-2 font-bold ${getLevelColor(p.remaining, p.capacity)}`}>{p.remaining}</td>
                <td className="px-4 py-2">{p.capacity}</td>
                <td className="px-4 py-2">{p.expiryDate || '-'}</td>
                <td className="px-4 py-2">{p.supplier || '-'}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button onClick={() => handleEditPesticide(p)} className="text-blue-500 hover:text-blue-400"><FiEdit /></button>
                  <button onClick={() => handleDeletePesticide(p)} className="text-red-500 hover:text-red-400"><FiTrash2 /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-6 relative">
            <button onClick={resetForm} className="absolute top-4 right-4 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"><FiX size={24} /></button>
            <h3 className="text-lg font-bold mb-4">{editingPesticide ? 'Edit Pesticide' : 'Add Pesticide'}</h3>

            <div className="space-y-3">
              <div>
                <label className="block mb-1">Name</label>
                <input type="text" value={newPesticide.name} onChange={(e) => setNewPesticide({...newPesticide, name: e.target.value})} className="w-full px-3 py-2 border rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Pesticide name" />
                {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
              </div>

              <div>
                <label className="block mb-1">Type</label>
                <select value={newPesticide.type} onChange={(e) => setNewPesticide({...newPesticide, type: e.target.value})} className="w-full px-3 py-2 border rounded border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100">
                  <option value="fungicide">Fungicide</option>
                  <option value="insecticide">Insecticide</option>
                  <option value="herbicide">Herbicide</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1">Capacity</label>
                  <input type="number" value={newPesticide.capacity} onChange={(e) => setNewPesticide({...newPesticide, capacity: Number(e.target.value)})} className="w-full px-3 py-2 border rounded" />
                  {formErrors.capacity && <p className="text-red-500 text-sm mt-1">{formErrors.capacity}</p>}
                </div>
                <div>
                  <label className="block mb-1">Remaining</label>
                  <input type="number" value={newPesticide.remaining} onChange={(e) => setNewPesticide({...newPesticide, remaining: Number(e.target.value)})} className="w-full px-3 py-2 border rounded" />
                  {formErrors.remaining && <p className="text-red-500 text-sm mt-1">{formErrors.remaining}</p>}
                </div>
              </div>

              <div>
                <label className="block mb-1">Expiry Date</label>
                <input type="date" value={newPesticide.expiryDate} onChange={(e) => setNewPesticide({...newPesticide, expiryDate: e.target.value})} className="w-full px-3 py-2 border rounded" />
                {formErrors.expiryDate && <p className="text-red-500 text-sm mt-1">{formErrors.expiryDate}</p>}
              </div>

              <div>
                <label className="block mb-1">Supplier</label>
                <input type="text" value={newPesticide.supplier} onChange={(e) => setNewPesticide({...newPesticide, supplier: e.target.value})} className="w-full px-3 py-2 border rounded" />
              </div>

              <button onClick={handleSubmitPesticide} className="w-full py-2 px-4 bg-primary-600 text-white rounded hover:bg-primary-500 mt-4">
                {editingPesticide ? 'Update Pesticide' : 'Add Pesticide'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PesticideInventory
