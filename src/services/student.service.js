import api from './api'

export const studentService = {
  getAllStudents: async () => {
    const response = await api.get('/students')
    return response.data
  },
  
  getStudentById: async (id) => {
    const response = await api.get(`/students/${id}`)
    return response.data
  },
  
  createStudent: async (studentData) => {
    const response = await api.post('/students', studentData)
    return response.data
  },
  
  updateStudent: async (id, studentData) => {
    const response = await api.put(`/students/${id}`, studentData)
    return response.data
  },
  
  deleteStudent: async (id) => {
    const response = await api.delete(`/students/${id}`)
    return response.data
  },
  
  getStudentsByRoom: async (roomNumber) => {
    const response = await api.get(`/students/room/${roomNumber}`)
    return response.data
  },
  
  searchStudents: async (query) => {
    const response = await api.get(`/students/search?q=${query}`)
    return response.data
  },
  
  getStudentStatistics: async () => {
    const response = await api.get('/students/statistics')
    return response.data
  },
  
  uploadStudentDocument: async (studentId, document) => {
    const formData = new FormData()
    formData.append('document', document)
    
    const response = await api.post(`/students/${id}/documents`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  }
}