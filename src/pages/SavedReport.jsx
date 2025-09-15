import React from "react";
import { useApp } from "../context/AppContext.jsx";

function SavedReports() {
  const { state } = useApp();

  if (state.quickScanResults.length === 0) {
    return <p className="p-4">No saved reports yet. Start a Quick Scan!</p>;
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-4">Saved Reports</h2>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-800">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Crop</th>
            <th className="border px-2 py-1">Disease</th>
            <th className="border px-2 py-1">Date</th>
          </tr>
        </thead>
        <tbody>
          {state.quickScanResults.map(report => (
            <tr key={report.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
              <td className="border px-2 py-1">{report.id}</td>
              <td className="border px-2 py-1">{report.crop}</td>
              <td className="border px-2 py-1">{report.disease}</td>
              <td className="border px-2 py-1">{report.date.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SavedReports;
