import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaUsers, FaBed, FaCheck, FaTimes } from 'react-icons/fa'
import Badge from '../common/Badge'
import { formatCurrency } from '../../utils/helpers'

const RoomCard = ({ room, onClick }) => {
  const { t } = useTranslation()

  const isFull = room.currentOccupancy >= room.capacity
  const occupancyPercentage = (room.currentOccupancy / room.capacity) * 100

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'success'
      case 'occupied': return 'primary'
      case 'full': return 'danger'
      case 'maintenance': return 'warning'
      default: return 'default'
    }
  }

  return (
    <div 
      className={`bg-white rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer ${
        isFull ? 'border-2 border-red-300' : ''
      }`}
      onClick={() => onClick && onClick(room)}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {t('rooms.room')} {room.number}
            </h3>
            <p className="text-sm text-gray-600">{room.type}</p>
          </div>
          
          <div className="flex items-center gap-2">
            {isFull ? (
              <FaCheck className="w-5 h-5 text-green-600" />
            ) : (
              <FaTimes className="w-5 h-5 text-gray-400" />
            )}
            <Badge variant={getStatusColor(room.status)}>
              {t(`status.${room.status}`)}
            </Badge>
          </div>
        </div>

        {/* Occupancy */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-700">
              <FaUsers className="w-4 h-4" />
              <span className="text-sm">
                {room.currentOccupancy} / {room.capacity} {t('rooms.students')}
              </span>
            </div>
            <span className="text-sm font-medium">
              {Math.round(occupancyPercentage)}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                occupancyPercentage >= 100 ? 'bg-red-500' : 
                occupancyPercentage >= 80 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(occupancyPercentage, 100)}%` }}
            />
          </div>
          
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>{room.currentOccupancy} {t('rooms.occupied')}</span>
            <span>{room.capacity - room.currentOccupancy} {t('rooms.availableBeds')}</span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">{t('rooms.floor')}:</span>
            <span className="font-medium">{room.floor}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">{t('rooms.building')}:</span>
            <span className="font-medium">{room.building}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">{t('finance.monthlyFee')}:</span>
            <span className="font-medium">{formatCurrency(room.monthlyFee)}</span>
          </div>
        </div>

        {/* Amenities */}
        {room.amenities && room.amenities.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              {t('rooms.amenities')}:
            </h4>
            <div className="flex flex-wrap gap-2">
              {room.amenities.slice(0, 3).map((amenity, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                >
                  {amenity}
                </span>
              ))}
              {room.amenities.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{room.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Residents */}
        {room.students && room.students.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              {t('rooms.residents')}:
            </h4>
            <div className="space-y-1">
              {room.students.slice(0, 3).map((student, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{student.name}</span>
                </div>
              ))}
              {room.students.length > 3 && (
                <div className="text-sm text-gray-500">
                  +{room.students.length - 3} {t('rooms.more')}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RoomCard