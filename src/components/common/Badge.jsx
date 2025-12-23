import React from 'react'
import { useTranslation } from 'react-i18next'

const Badge = ({ 
  children, 
  variant = 'default',
  size = 'medium',
  rounded = 'full',
  className = ''
}) => {
  const { t } = useTranslation()
  
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    primary: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    dark: 'bg-gray-800 text-white'
  }
  
  const sizes = {
    small: 'px-2 py-0.5 text-xs',
    medium: 'px-3 py-1 text-sm',
    large: 'px-4 py-1.5 text-base'
  }
  
  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full'
  }
  
  const badgeClass = `inline-flex items-center font-medium ${variants[variant]} ${sizes[size]} ${roundedClasses[rounded]} ${className}`

  return (
    <span className={badgeClass}>
      {children}
    </span>
  )
}

export default Badge