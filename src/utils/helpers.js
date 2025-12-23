import { format, parseISO, isValid, differenceInDays } from 'date-fns'

// Format date
export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return 'N/A'
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return isValid(dateObj) ? format(dateObj, formatStr) : 'Invalid Date'
}

// Format currency
export const formatCurrency = (amount, currency = 'AFN') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(amount || 0)
}

// Calculate days until due date
export const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null
  const today = new Date()
  const due = typeof dueDate === 'string' ? parseISO(dueDate) : dueDate
  return differenceInDays(due, today)
}

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Validate phone number (Afghanistan format)
export const validatePhone = (phone) => {
  const re = /^(\+93|0)?[7][0-9]{8}$/
  return re.test(phone)
}

// Validate National ID (Tazkira)
export const validateNationalId = (id) => {
  const re = /^[0-9]{10}$/
  return re.test(id)
}

// Truncate text
export const truncateText = (text, maxLength = 50) => {
  if (!text) return ''
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
}

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Calculate age from birth date
export const calculateAge = (birthDate) => {
  if (!birthDate) return null
  const today = new Date()
  const birth = typeof birthDate === 'string' ? parseISO(birthDate) : birthDate
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Debounce function
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    active: 'green',
    inactive: 'gray',
    pending: 'yellow',
    completed: 'green',
    cancelled: 'red',
    approved: 'blue',
    rejected: 'red',
    paid: 'green',
    unpaid: 'red',
    partial: 'orange',
    full: 'red',
    available: 'green',
    occupied: 'blue',
    maintenance: 'purple'
  }
  return colors[status] || 'gray'
}