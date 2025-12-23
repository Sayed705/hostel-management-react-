import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import RoomList from '../../components/rooms/RoomList'
import RoomCard from '../../components/rooms/RoomCard'
import AddRoomModal from '../../components/rooms/AddRoomModal'
import { FaPlus, FaSearch, FaFilter, FaBed } from 'react-icons/fa'

const AdminRooms = () => {
  const { t } = useTranslation()
  const [rooms, setRooms] = useState([])
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'detail'
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load mock data
    setTimeout(() => {
      const mockRooms = [
        {
          id: 1,
          number: '101',
          type: 'Single AC',
          capacity: 1,
          currentOccupancy: 1,
          floor: '1',
          building: 'Main',
          monthlyFee: 5000,
          status: 'full',
          amenities: ['AC', 'Attached Bath', 'WiFi', 'Study Table'],
          students: [
            { id: 1, name: 'Ahmad Khan' }
          ]
        },
        {
          id: 2,
          number: '102',
          type: 'Double Non-AC',
          capacity: 2,
          currentOccupancy: 1,
          floor: '1',
          building: 'Main',
          monthlyFee: 3000,
          status: 'available',
          amenities: ['Common Bath', 'Study Table'],
          students: [
            { id: 2, name: 'Ali Ahmad' }
          ]
        },
        {
          id: 3,
          number: '201',
          type: 'Triple Room',
          capacity: 3,
          currentOccupancy: 2,
          floor: '2',
          building: 'Main',
          monthlyFee: 2500,
          status: 'available',
          amenities: ['Common Bath', 'Study Table', 'Wardrobe'],
          students: [
            { id: 3, name: 'Mohammad Naser' },
            { id: 4, name: 'Hassan Ali' }
          ]
        },
        {
          id: 4,
          number: '202',
          type: 'Single Non-AC',
          capacity: 1,
          currentOccupancy: 0,
          floor: '2',
          building: 'Annex',
          monthlyFee: 4000,
          status: 'available',
          amenities: ['Attached Bath', 'Study Table', 'WiFi'],
          students: []
        },
        {
          id: 5,
          number: '301',
          type: 'Dormitory',
          capacity: 6,
          currentOccupancy: 5,
          floor: '3',
          building: 'New',
          monthlyFee: 2000,
          status: 'available',
          amenities: ['Common Bath', 'Study Area', 'WiFi', 'Lockers'],
          students: [
            { id: 5, name: 'Khalid Noor' },
            { id: 6, name: 'Jamal Ahmad' },
            { id: 7, name: 'Rahimullah' },
            { id: 8, name: 'Samiullah' },
            { id: 9, name: 'Nasir Khan' }
          ]
        },
        {
          id: 6,
          number: '302',
          type: 'Double AC',
          capacity: 2,
          currentOccupancy: 2,
          floor: '3',
          building: 'New',
          monthlyFee: 4000,
          status: 'full',
          amenities: ['AC', 'Attached Bath', 'WiFi', 'Study Table', 'Wardrobe'],
          students: [
            { id: 10, name: 'Farid Ahmad' },
            { id: 11, name: 'Basir Mohammadi' }
          ]
        }
      ]
      
      setRooms(mockRooms)
      setLoading(false)
    }, 1000)
  }, [])

  const handleAddRoom = (roomData) => {
    const newRoom = {
      ...roomData,
      id: rooms.length + 1,
      currentOccupancy: 0,
      students: []
    }
    setRooms([...rooms, newRoom])
    setIsAddModalOpen(false)
  }

  const handleRoomClick = (room) => {
    setSelectedRoom(room)
    setViewMode('detail')
  }

  const handleUpdateRoom = (roomId, updatedData) => {
    setRooms(rooms.map(room => 
      room.id === roomId ? { ...room, ...updatedData } : room
    ))
    setSelectedRoom(null)
    setViewMode('grid')
  }

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.number.includes(searchTerm) ||
                         room.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.building.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filter === 'all' || room.status === filter
    
    return matchesSearch && matchesFilter
  })

  const stats = {
    totalRooms: rooms.length,
    availableRooms: rooms.filter(r => r.status !== 'full').length,
    fullRooms: rooms.filter(r => r.status === 'full').length,
    totalCapacity: rooms.reduce((sum, room) => sum + room.capacity, 0),
    totalOccupied: rooms.reduce((sum, room) => sum + room.currentOccupancy, 0)
  }

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('common.rooms')}</h1>
            <p className="text-gray-600">
              {t('rooms.totalRooms')}: {stats.totalRooms} | {t('rooms.availableRooms')}: {stats.availableRooms}
            </p>
          </div>
          
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaPlus className="w-4 h-4" />
            <span>{t('rooms.addRoom')}</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('rooms.totalRooms')}</p>
                <p className="text-xl font-bold text-blue-600 mt-1">{stats.totalRooms}</p>
              </div>
              <FaBed className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('rooms.availableRooms')}</p>
                <p className="text-xl font-bold text-green-600 mt-1">{stats.availableRooms}</p>
              </div>
              <FaBed className="w-8 h-8 text-green-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('rooms.fullRooms')}</p>
                <p className="text-xl font-bold text-red-600 mt-1">{stats.fullRooms}</p>
              </div>
              <FaBed className="w-8 h-8 text-red-400" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('rooms.totalCapacity')}</p>
                <p className="text-xl font-bold text-purple-600 mt-1">{stats.totalCapacity}</p>
              </div>
              <FaBed className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="search"
                  placeholder={t('rooms.searchRooms')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaFilter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">{t('common.all')}</option>
                  <option value="available">{t('status.available')}</option>
                  <option value="full">{t('status.full')}</option>
                  <option value="maintenance">{t('status.maintenance')}</option>
                </select>
              </div>
            </div>
            
            <div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex-1 px-4 py-2 rounded-lg ${
                    viewMode === 'grid'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {t('common.grid')}
                </button>
                <button
                  onClick={() => setViewMode('detail')}
                  disabled={!selectedRoom}
                  className={`flex-1 px-4 py-2 rounded-lg ${
                    viewMode === 'detail'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50'
                  }`}
                >
                  {t('common.details')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'grid' ? (
          <RoomList
            rooms={filteredRooms}
            loading={loading}
            onRoomClick={handleRoomClick}
          />
        ) : selectedRoom ? (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {t('rooms.room')} {selectedRoom.number}
                </h2>
                <p className="text-gray-600">{selectedRoom.type}</p>
              </div>
              <button
                onClick={() => setViewMode('grid')}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                {t('common.back')}
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Room Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">{t('rooms.roomDetails')}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.roomNumber')}:</span>
                    <span className="font-medium">{selectedRoom.number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.roomType')}:</span>
                    <span className="font-medium">{selectedRoom.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.capacity')}:</span>
                    <span className="font-medium">{selectedRoom.capacity} {t('rooms.students')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.currentOccupancy')}:</span>
                    <span className="font-medium">{selectedRoom.currentOccupancy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.floor')}:</span>
                    <span className="font-medium">{selectedRoom.floor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('rooms.building')}:</span>
                    <span className="font-medium">{selectedRoom.building}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('finance.monthlyFee')}:</span>
                    <span className="font-medium">{selectedRoom.monthlyFee} AFN</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('common.status')}:</span>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      selectedRoom.status === 'available' ? 'bg-green-100 text-green-800' :
                      selectedRoom.status === 'full' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {t(`status.${selectedRoom.status}`)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('rooms.amenities')}</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Residents */}
              {selectedRoom.students && selectedRoom.students.length > 0 && (
                <div className="lg:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('rooms.residents')}</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {selectedRoom.students.map((student, index) => (
                        <div key={index} className="bg-white p-4 rounded-lg shadow">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <FaBed className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-gray-500">Student ID: #{student.id}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">{t('rooms.selectRoomToView')}</p>
          </div>
        )}
      </div>

      {/* Add Room Modal */}
      <AddRoomModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddRoom}
      />
    </PageWrapper>
  )
}

export default AdminRooms