import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaPhone, FaMapMarkerAlt, FaIdCard, FaCalendarAlt } from 'react-icons/fa'
import Badge from '../common/Badge'
import { formatDate } from '../../utils/helpers'

const StudentCard = ({ student, onClick }) => {
  const { t } = useTranslation()

  const getFeeStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'success'
      case 'unpaid': return 'danger'
      case 'partial': return 'warning'
      default: return 'default'
    }
  }

  return (
    <div 
      className="bg-white rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onClick && onClick(student)}
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {student.fullName}
            </h3>
            <p className="text-sm text-gray-600">{student.fatherName}</p>
          </div>
          
          <Badge variant={getFeeStatusColor(student.feeStatus)}>
            {t(`status.${student.feeStatus}`)}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaIdCard className="w-4 h-4" />
            <span>{student.nationalId}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaPhone className="w-4 h-4" />
            <span>{student.studentMobile}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FaMapMarkerAlt className="w-4 h-4" />
            <span>{student.province}, {student.district}</span>
          </div>
          
          {student.joinDate && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaCalendarAlt className="w-4 h-4" />
              <span>{formatDate(student.joinDate)}</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {t('rooms.room')} {student.roomNumber}
              </p>
              <p className="text-xs text-gray-500">{student.roomType}</p>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">
                {student.monthlyFee} AFN
              </p>
              <p className="text-xs text-gray-500">{t('finance.monthlyFee')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentCard