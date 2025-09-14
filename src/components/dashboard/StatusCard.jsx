import React from 'react';
import { 
  FiActivity, 
  FiDroplet, 
  FiCamera, 
  FiShield,
  FiTrendingUp,
  FiTrendingDown,
  FiAlertTriangle,
  FiCheckCircle,
  FiMinus,
  FiInfo
} from 'react-icons/fi';

function StatusCard({ 
  title, 
  value, 
  icon, 
  status, 
  description, 
  trend, 
  onClick,
  loading = false,
  size = 'default'
}) {
  // Get appropriate icon based on type
  const getIcon = () => {
    switch (icon) {
      case 'system':
        return <FiActivity className="h-6 w-6" />;
      case 'tank':
        return <FiDroplet className="h-6 w-6" />;
      case 'camera':
        return <FiCamera className="h-6 w-6" />;
      case 'detection':
        return <FiShield className="h-6 w-6" />;
      default:
        return <FiActivity className="h-6 w-6" />;
    }
  };

  // Get color scheme based on status
  const getStatusColor = () => {
    switch (status) {
      case 'online':
      case 'good':
        return {
          text: 'text-green-700',
          bg: 'bg-green-100',
          border: 'border-green-200',
          icon: 'text-green-600'
        };
      case 'warning':
        return {
          text: 'text-yellow-700',
          bg: 'bg-yellow-100',
          border: 'border-yellow-200',
          icon: 'text-yellow-600'
        };
      case 'offline':
      case 'error':
        return {
          text: 'text-red-700',
          bg: 'bg-red-100',
          border: 'border-red-200',
          icon: 'text-red-600'
        };
      default:
        return {
          text: 'text-gray-700',
          bg: 'bg-gray-100',
          border: 'border-gray-200',
          icon: 'text-gray-600'
        };
    }
  };

  // Get status icon
  const getStatusIcon = () => {
    switch (status) {
      case 'online':
      case 'good':
        return <FiCheckCircle className="h-4 w-4" />;
      case 'warning':
        return <FiAlertTriangle className="h-4 w-4" />;
      case 'offline':
      case 'error':
        return <FiAlertTriangle className="h-4 w-4" />;
      default:
        return <FiInfo className="h-4 w-4" />;
    }
  };

  // Get trend icon and color
  const getTrendInfo = () => {
    if (!trend) return { icon: null, color: 'text-gray-500' };
    
    if (trend.includes('+') || trend.toLowerCase().includes('up') || trend.toLowerCase().includes('increase')) {
      return {
        icon: <FiTrendingUp className="h-3 w-3" />,
        color: 'text-green-600'
      };
    } else if (trend.includes('-') || trend.toLowerCase().includes('down') || trend.toLowerCase().includes('decrease')) {
      return {
        icon: <FiTrendingDown className="h-3 w-3" />,
        color: 'text-red-600'
      };
    } else {
      return {
        icon: <FiMinus className="h-3 w-3" />,
        color: 'text-gray-500'
      };
    }
  };

  // Handle card sizes
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return {
          padding: 'p-3',
          textSize: {
            title: 'text-xs',
            value: 'text-xl',
            description: 'text-xs'
          }
        };
      case 'large':
        return {
          padding: 'p-6',
          textSize: {
            title: 'text-md',
            value: 'text-4xl',
            description: 'text-sm'
          }
        };
      default:
        return {
          padding: 'p-4',
          textSize: {
            title: 'text-sm',
            value: 'text-3xl',
            description: 'text-xs'
          }
        };
    }
  };

  const colors = getStatusColor();
  const trendInfo = getTrendInfo();
  const sizeClasses = getSizeClasses();

  return (
    <div 
      className={`
        stats-card rounded-xl border ${colors.border} bg-white 
        shadow-sm transition-all duration-200 hover:shadow-md
        ${onClick ? 'cursor-pointer hover:scale-[1.02]' : ''}
        ${sizeClasses.padding}
      `}
      onClick={onClick}
    >
      {loading ? (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`rounded-xl border p-3 ${colors.bg} ${colors.border} animate-pulse`}>
              <div className="h-6 w-6 rounded-full bg-gray-300"></div>
            </div>
            <div className="flex-1">
              <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
              <div className="h-8 w-16 bg-gray-300 rounded mb-2"></div>
              <div className="h-3 w-32 bg-gray-200 rounded"></div>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <div className={`rounded-full border p-2 ${colors.bg} ${colors.border} animate-pulse`}>
              <div className="h-4 w-4 rounded-full bg-gray-300"></div>
            </div>
            <div className="h-4 w-12 bg-gray-200 rounded"></div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`rounded-xl border p-3 ${colors.bg} ${colors.border}`}>
              {getIcon()}
            </div>
            <div className="flex-1">
              <p className={`font-semibold mb-1 ${colors.text} ${sizeClasses.textSize.title}`}>
                {title}
              </p>
              <p className={`font-bold mb-1 text-gray-900 ${sizeClasses.textSize.value}`}>
                {value}
              </p>
              <p className={`text-gray-500 ${sizeClasses.textSize.description}`}>
                {description}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <div className={`rounded-full border p-2 ${colors.bg} ${colors.border}`}>
              {getStatusIcon()}
            </div>
            {trend && (
              <div className={`flex items-center space-x-1 text-xs font-medium ${trendInfo.color}`}>
                {trendInfo.icon}
                <span>{trend}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StatusCard;