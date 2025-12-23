import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  FaBell, 
  FaCheck, 
  FaTrash, 
  FaFilter,
  FaEnvelopeOpen,
  FaEnvelope
} from 'react-icons/fa'
import NotificationItem from './NotificationItem'
import Select from '../common/Select'

const NotificationList = ({ 
  notifications = [], 
  onMarkAsRead, 
  onMarkAllAsRead, 
  onDelete,
  onClearAll 
}) => {
  const { t } = useTranslation()
  const [filter, setFilter] = useState('all')

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read
    if (filter === 'read') return notification.read
    return true
  })

  const unreadCount = notifications.filter(n => !n.read).length

  const filterOptions = [
    { value: 'all', label: t('common.all') },
    { value: 'unread', label: t('notifications.unread') },
    { value: 'read', label: t('notifications.read') }
  ]

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Header */}
      <div className="px-6 py-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <FaBell className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {t('notifications.notifications')}
              </h2>
              <p className="text-sm text-gray-600">
                {unreadCount} {t('notifications.unreadNotifications')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <FaCheck className="w-4 h-4" />
                <span>{t('notifications.markAllRead')}</span>
              </button>
            )}
            
            {notifications.length > 0 && (
              <button
                onClick={onClearAll}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                <FaTrash className="w-4 h-4" />
                <span>{t('notifications.clearAll')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 border-b bg-gray-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-400" />
            <span className="text-sm font-medium">{t('common.filter')}:</span>
          </div>
          
          <div className="w-48">
            <Select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              options={filterOptions}
            />
          </div>
          
          <div className="ml-auto flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <FaEnvelopeOpen className="w-4 h-4 text-green-600" />
              <span>{notifications.filter(n => n.read).length} {t('notifications.read')}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaEnvelope className="w-4 h-4 text-blue-600" />
              <span>{unreadCount} {t('notifications.unread')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-gray-200">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkAsRead={onMarkAsRead}
              onClick={() => console.log('Notification clicked:', notification)}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <FaBell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {filter === 'unread' 
                ? t('notifications.noUnreadNotifications')
                : t('notifications.noNotifications')
              }
            </p>
          </div>
        )}
      </div>

      {/* Summary */}
      {notifications.length > 0 && (
        <div className="px-6 py-4 border-t bg-gray-50">
          <div className="flex justify-between text-sm text-gray-600">
            <span>
              {t('common.showing')} {filteredNotifications.length} {t('common.of')} {notifications.length} {t('notifications.notifications')}
            </span>
            <div className="flex items-center gap-4">
              <button
                onClick={onMarkAllAsRead}
                className="text-blue-600 hover:text-blue-800"
                disabled={unreadCount === 0}
              >
                {t('notifications.markAllRead')}
              </button>
              <button
                onClick={onClearAll}
                className="text-red-600 hover:text-red-800"
              >
                {t('notifications.clearAll')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationList