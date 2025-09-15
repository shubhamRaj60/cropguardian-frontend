import React, { useState } from 'react'
import { format } from 'date-fns'

function SprayHistory() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedSpray, setSelectedSpray] = useState(null)

  const sprayHistory = [
    {
      id: 1,
      amount: 12,
      coverage: 80,
      efficiency: 92,
      timestamp: new Date(),
      notes: 'Sprayed during morning. Light wind, effective coverage achieved.'
    },
    {
      id: 2,
      amount: 8,
      coverage: 60,
      efficiency: 85,
      timestamp: new Date(),
      notes: 'Evening spray, humidity high. Reduced efficiency expected.'
    }
  ]

  // CSV Export function
  const exportCSV = () => {
    const headers = ['ID', 'Amount (L)', 'Coverage (%)', 'Efficiency (%)', 'Timestamp', 'Notes']
    const rows = sprayHistory.map(spray => [
      spray.id,
      spray.amount,
      spray.coverage,
      spray.efficiency,
      format(spray.timestamp, 'MMM dd, yyyy HH:mm'),
      `"${spray.notes.replace(/"/g, '""')}"`
    ])

    const csvContent = [headers, ...rows].map(e => e.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', 'spray_history.csv')
    link.click()
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Spray History
        </h2>
        <button
          onClick={exportCSV}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg"
        >
          Export Report
        </button>
      </div>

      {/* History Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400 border">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
            <tr>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Coverage</th>
              <th className="px-4 py-2">Efficiency</th>
              <th className="px-4 py-2">Time</th>
              <th className="px-4 py-2">Notes</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {sprayHistory.map(spray => (
              <tr
                key={spray.id}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="px-4 py-2">{spray.amount} L</td>
                <td className="px-4 py-2">{spray.coverage}%</td>
                <td className="px-4 py-2">{spray.efficiency}%</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  {format(spray.timestamp, 'MMM dd, yyyy HH:mm')}
                </td>
                <td className="px-4 py-2 max-w-xs truncate">
                  {spray.notes}
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => {
                      setSelectedSpray(spray)
                      setModalOpen(true)
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && selectedSpray && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-lg w-full p-6 overflow-y-auto">
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">
              Spray Details
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Amount</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {selectedSpray.amount} L
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Coverage</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {selectedSpray.coverage}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Efficiency</p>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {selectedSpray.efficiency}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Timestamp</p>
                  <p className="font-medium text-gray-900 dark:text-white break-words">
                    {format(selectedSpray.timestamp, 'MMM dd, yyyy HH:mm')}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Notes</p>
                <p className="font-medium text-gray-900 dark:text-white break-words">
                  {selectedSpray.notes}
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SprayHistory
