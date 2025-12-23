import React from 'react'
import { FaArrowUp, FaArrowDown } from 'react-icons/fa'
import { formatCurrency } from '../../utils/helpers'

const StatCard = ({ 
  title, 
  value, 
  icon, 
  trend = null, 
  trendLabel = '', 
  color = 'blue',
  format = 'number' 
}) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    red: 'bg-red-100 text-red-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    purple: 'bg-purple-100 text-purple-600',
    pink: 'bg-pink-100 text-pink-600'
  }

  const formattedValue = format === 'currency' ? formatCurrency(value) : value

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 mt-2">
            {formattedValue}
          </p>
          
          {trend !== null && (
            <div className="flex items-center mt-2">
              {trend > 0 ? (
                <FaArrowUp className="w-4 h-4 text-green-500" />
              ) : (
                <FaArrowDown className="w-4 h-4 text-red-500" />
              )}
              <span className={`ml-1 text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {Math.abs(trend)}% {trendLabel}
              </span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatCard