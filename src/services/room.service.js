import api from './api'

export const roomService = {
  getAllRooms: async () => {
    const response = await api.get('/rooms')
    return response.data
  },
  
  getRoomById: async (id) => {
    const response = await api.get(`/rooms/${id}`)
    return response.data
  },
  
  createRoom: async (roomData) => {
    const response = await api.post('/rooms', roomData)
    return response.data
  },
  
  updateRoom: async (id, roomData) => {
    const response = await api.put(`/rooms/${id}`, roomData)
    return response.data
  },
  
  deleteRoom: async (id) => {
    const response = await api.delete(`/rooms/${id}`)
    return response.data
  },
  
  assignStudentToRoom: async (roomId, studentId) => {
    const response = await api.post(`/rooms/${roomId}/assign`, { studentId })
    return response.data
  },
  
  removeStudentFromRoom: async (roomId, studentId) => {
    const response = await api.post(`/rooms/${roomId}/remove`, { studentId })
    return response.data
  },
  
  getRoomStatistics: async () => {
    const response = await api.get('/rooms/statistics')
    return response.data
  },
  
  getAvailableRooms: async () => {
    const response = await api.get('/rooms/available')
    return response.data
  },
  
  searchRooms: async (query) => {
    const response = await api.get(`/rooms/search?q=${query}`)
    return response.data
  }
}