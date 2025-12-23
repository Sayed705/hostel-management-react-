import React from 'react'
import { useTranslation } from 'react-i18next'
import RoomCard from './RoomCard'

const RoomList = ({ rooms, loading = false, onRoomClick }) => {
  const { t } = useTranslation()

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow animate-pulse">
            <div className="p-6">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/3 mb-6"></div>
              <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-2 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!rooms || rooms.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t('common.noData')}</p>
      </div>
    )
  }

  const availableRooms = rooms.filter(room => room.status !== 'full')
  const fullRooms = rooms.filter(room => room.status === 'full')

  return (
    <div className="space-y-8">
      {/* Available Rooms */}
      {availableRooms.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('rooms.availableRooms')} ({availableRooms.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onClick={onRoomClick}
              />
            ))}
          </div>
        </div>
      )}

      {/* Full Rooms */}
      {fullRooms.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('rooms.fullRooms')} ({fullRooms.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fullRooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onClick={onRoomClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default RoomList