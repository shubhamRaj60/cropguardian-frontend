import React, { useState, useMemo } from 'react'
import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { FiInfo } from 'react-icons/fi'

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
        hoverBackgroundColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(156, 163, 175, 1)',
        ],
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
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 11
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
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed
            return `${label}: ${value}%`;
          },
          afterLabel: function(context) {
            return diseaseDescriptions[context.label];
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

  // Calculate total for percentage display
  const total = diseaseData.datasets[0].data.reduce((acc, value) => acc + value, 0);

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row items-center">
        {/* Chart container */}
        <div className="relative h-48 w-48 mx-auto md:mx-0">
          <Doughnut data={diseaseData} options={options} />
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-gray-900 dark:text-white">{total}%</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">of plants</span>
          </div>
        </div>

        {/* Disease details panel */}
        <div className="flex-1 md:ml-4 mt-4 md:mt-0">
          <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Condition Details</h4>
          
          <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
            {diseaseData.labels.map((disease, index) => {
              const percentage = diseaseData.datasets[0].data[index];
              const isActive = activeDisease === disease;
              
              return (
                <div 
                  key={disease}
                  className={`p-2 rounded-lg border transition-all ${
                    isActive 
                      ? 'border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800/30' 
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
                      <span className="text-xs font-medium text-gray-900 dark:text-white">{disease}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary information */}
      <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
        <div className="flex items-start">
          <div className="flex-shrink-0 mt-0.5">
            <FiInfo className="w-4 h-4 text-blue-500" />
          </div>
          <div className="ml-2">
            <p className="text-xs font-medium text-blue-800 dark:text-blue-300">About this data</p>
            <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
              Distribution of plant health conditions detected by our system.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiseaseDistribution