import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  FaUser, 
  FaMoneyBillWave, 
  FaBed, 
  FaBell, 
  FaExclamationTriangle,
  FaCheckCircle,
  FaClock
} from 'react-icons/fa'
import { formatDate } from '../../utils/helpers'

const NotificationItem = ({ notification, onMarkAsRead, onClick }) => {
  const { t } = useTranslation()

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'student_added':
      case 'student_deleted':
        return <FaUser className="w-5 h-5" />
      case 'fee_status_changed':
      case 'payment_reminder':
        return <FaMoneyBillWave className="w-5 h-5" />
      case 'room_full':
        return <FaBed className="w-5 h-5" />
      case 'complaint_submitted':
        return <FaExclamationTriangle className="w-5 h-5" />
      default:
        return <FaBell className="w-5 h-5" />
    }
  }

  const getNotificationColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 border-red-300'
      case 'important':
        return 'bg-yellow-100 border-yellow-300'
      default:
        return 'bg-blue-100 border-blue-300'
    }
  }

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'urgent':
        return t('notifications.urgent')
      case 'important':
        return t('notifications.important')
      default:
        return t('notifications.normal')
    }
  }

  return (
    <div 
      className={`border rounded-lg p-4 mb-3 cursor-pointer transition-all hover:shadow-md ${
        notification.read ? 'opacity-75' : ''
      } ${getNotificationColor(notification.priority)}`}
      onClick={() => onClick && onClick(notification)}
    >
      <div className="flex items-start">
        {/* / */}
        <div className="flex mt-1">
          <div className="p-2 rounded-full bg-white">
            {getNotificationIcon(notification.type)}
          </div>
        </div>
        
        <div className="ml-4 flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-medium text-gray-900">
                {notification.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {notification.message}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <span className={`px-2 py-1 text-xs rounded-full ${
                notification.priority === 'urgent' ? 'bg-red-200 text-red-800' :
                notification.priority === 'important' ? 'bg-yellow-200 text-yellow-800' :
                'bg-blue-200 text-blue-800'
              }`}>
                {getPriorityText(notification.priority)}
              </span>
              
              {!notification.read && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onMarkAsRead && onMarkAsRead(notification.id)
                  }}
                  className="p-1 text-blue-600 hover:text-blue-800"
                  title={t('notifications.markAsRead')}
                >
                  <FaCheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <FaClock className="w-3 h-3" />
              <span>{formatDate(notification.timestamp, 'MMM dd, hh:mm a')}</span>
            </div>
            
            {notification.userId && (
              <span>User ID: #{notification.userId}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationItem