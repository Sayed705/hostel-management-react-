import api from './api'

export const financeService = {
  // Fee Management
  getAllFees: async () => {
    const response = await api.get('/fees')
    return response.data
  },
  
  collectFee: async (feeData) => {
    const response = await api.post('/fees/collect', feeData)
    return response.data
  },
  
  updateFeeStatus: async (feeId, status) => {
    const response = await api.put(`/fees/${feeId}/status`, { status })
    return response.data
  },
  
  getStudentFeeHistory: async (studentId) => {
    const response = await api.get(`/fees/student/${studentId}`)
    return response.data
  },
  
  // Expense Management
  getAllExpenses: async () => {
    const response = await api.get('/expenses')
    return response.data
  },
  
  createExpense: async (expenseData) => {
    const response = await api.post('/expenses', expenseData)
    return response.data
  },
  
  updateExpense: async (expenseId, expenseData) => {
    const response = await api.put(`/expenses/${expenseId}`, expenseData)
    return response.data
  },
  
  deleteExpense: async (expenseId) => {
    const response = await api.delete(`/expenses/${expenseId}`)
    return response.data
  },
  
  // Reports
  getDailyReport: async (date) => {
    const response = await api.get(`/reports/daily?date=${date}`)
    return response.data
  },
  
  getWeeklyReport: async () => {
    const response = await api.get('/reports/weekly')
    return response.data
  },
  
  getMonthlyReport: async (month, year) => {
    const response = await api.get(`/reports/monthly?month=${month}&year=${year}`)
    return response.data
  },
  
  getFinancialSummary: async () => {
    const response = await api.get('/reports/summary')
    return response.data
  },
  
  // Income
  getAllIncome: async () => {
    const response = await api.get('/income')
    return response.data
  },
  
  addIncome: async (incomeData) => {
    const response = await api.post('/income', incomeData)
    return response.data
  }
}