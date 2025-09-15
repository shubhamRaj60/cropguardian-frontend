import React, { useState, useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { FiInfo, FiDownload } from 'react-icons/fi'

ChartJS.register(ArcElement, Tooltip, Legend)

function DiseaseDistribution() {
  const [activeDisease, setActiveDisease] = useState(null);

  const diseaseData = useMemo(() => ({
    labels: ['Leaf Blight', 'Powdery Mildew', 'Rust', 'Anthracnose', 'Bacterial Spot', 'Healthy'],
    datasets: [
      {
        data: [35, 25, 15, 12, 8, 5],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(156, 163, 175, 0.8)',
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(245, 158, 11)',
          'rgb(16, 185, 129)',
          'rgb(59, 130, 246)',
          'rgb(139, 92, 246)',
          'rgb(156, 163, 175)',
        ],
        borderWidth: 2,
        hoverBorderWidth: 3,
      },
    ],
  }), []);

  const diseaseDescriptions = {
    'Leaf Blight': 'Fungal disease causing brown spots on leaves that can spread quickly in warm, wet conditions.',
    'Powdery Mildew': 'White powdery fungus on leaf surfaces that thrives in humid conditions with poor air circulation.',
    'Rust': 'Orange or brown pustules on leaf undersides that can weaken plants and reduce yield.',
    'Anthracnose': 'Dark, sunken lesions on leaves, stems, or fruits that spread during rainy periods.',
    'Bacterial Spot': 'Small water-soaked spots that turn brown or black, often with yellow halos.',
    'Healthy': 'Plants showing no signs of disease or stress.'
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    animation: {
      animateScale: true,
      animateRotate: true,
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 12
          }
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1F2937',
        bodyColor: '#4B5563',
        borderColor: '#E5E7EB',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: function (context) {
            const label = context.label || ''
            const value = context.parsed
            return `${label}: ${value}%`
          },
          afterLabel: function (context) {
            return diseaseDescriptions[context.label]
          }
        }
      }
    },
    onHover: (event, chartElements) => {
      if (chartElements.length > 0) {
        const index = chartElements[0].index;
        setActiveDisease(diseaseData.labels[index]);
      } else {
        setActiveDisease(null);
      }
    },
  }

  const total = diseaseData.datasets[0].data.reduce((acc, value) => acc + value, 0);

  // Export to CSV
  const handleExport = () => {
    const rows = [["Disease", "Percentage"]];
    diseaseData.labels.forEach((label, i) => {
      rows.push([label, diseaseData.datasets[0].data[i]]);
    });
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "disease_distribution.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="h-full flex flex-col space-y-3">
      {/* Header with download */}
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white">Disease Distribution</h3>
        <button
          onClick={handleExport}
          className="flex items-center text-xs px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
        >
          <FiDownload className="mr-1.5" /> Export CSV
        </button>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center">
        {/* Chart */}
        <div className="relative h-56 w-56 mx-auto md:mx-0">
          <Doughnut data={diseaseData} options={options} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-gray-900 dark:text-white">{total}%</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">of plants</span>
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 md:ml-5 mt-5 md:mt-0 w-full">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Condition Details</h4>
          <div className="space-y-2 max-h-36 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
            {diseaseData.labels.map((disease, index) => {
              const percentage = diseaseData.datasets[0].data[index];
              const isActive = activeDisease === disease;

              return (
                <div
                  key={disease}
                  className={`p-2 rounded-lg border text-xs transition-all cursor-pointer ${
                    isActive
                      ? 'border-blue-300 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-700'
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                  onMouseEnter={() => setActiveDisease(disease)}
                  onMouseLeave={() => setActiveDisease(null)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: diseaseData.datasets[0].backgroundColor[index] }}
                      ></div>
                      <span className="font-medium text-gray-900 dark:text-white">{disease}</span>
                    </div>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">{percentage}%</span>
                  </div>
                  {isActive && (
                    <p className="mt-1 text-gray-600 dark:text-gray-400">{diseaseDescriptions[disease]}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer info */}
      <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
        <div className="flex items-start">
          <FiInfo className="w-4 h-4 text-blue-500 mt-0.5" />
          <div className="ml-2">
            <p className="text-xs font-medium text-blue-800 dark:text-blue-300">About this data</p>
            <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
              Distribution of plant health conditions detected by the system.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiseaseDistribution
