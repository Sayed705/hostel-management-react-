import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaCheckCircle, FaTimesCircle, FaExclamationCircle } from 'react-icons/fa'

const FeeStatusBadge = ({ status, amount }) => {
  const { t } = useTranslation()

  const getStatusConfig = () => {
    switch (status) {
      case 'paid':
        return {
          icon: <FaCheckCircle className="w-4 h-4" />,
          bgColor: 'bg-green-100',
          textColor: 'text-green-800',
          borderColor: 'border-green-300',
          label: t('status.paid')
        }
      case 'unpaid':
        return {
          icon: <FaTimesCircle className="w-4 h-4" />,
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          borderColor: 'border-red-300',
          label: t('status.unpaid')
        }
      case 'partial':
        return {
          icon: <FaExclamationCircle className="w-4 h-4" />,
          bgColor: 'bg-yellow-100',
          textColor: 'text-yellow-800',
          borderColor: 'border-yellow-300',
          label: t('status.partial')
        }
      case 'overdue':
        return {
          icon: <FaExclamationCircle className="w-4 h-4" />,
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
          borderColor: 'border-red-300',
          label: t('status.overdue')
        }
      default:
        return {
          icon: '?',
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-800',
          borderColor: 'border-gray-300',
          label: t('common.unknown')
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${config.bgColor} ${config.textColor} ${config.borderColor}`}>
      {config.icon}
      <span className="text-sm font-medium">{config.label}</span>
      {amount && (
        <span className="text-xs opacity-75">
          ({amount})
        </span>
      )}
    </div>
  )
}

export default FeeStatusBadge