import api from './api'

export const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password })
    return response.data
  },
  
  logout: async () => {
    await api.post('/auth/logout')
  },
  
  refreshToken: async () => {
    const response = await api.post('/auth/refresh')
    return response.data
  },
  
  getProfile: async () => {
    const response = await api.get('/auth/profile')
    return response.data
  },
  
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData)
    return response.data
  },
  
  changePassword: async (oldPassword, newPassword) => {
    const response = await api.put('/auth/change-password', { oldPassword, newPassword })
    return response.data
  }
}