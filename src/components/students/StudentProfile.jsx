import React from 'react'
import { useTranslation } from 'react-i18next'
import { 
  FaUser, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaIdCard, 
  FaCalendarAlt,
  FaMoneyBillWave,
  FaBed,
  FaFileInvoiceDollar
} from 'react-icons/fa'
import Badge from '../common/Badge'
import { formatDate, formatCurrency } from '../../utils/helpers'

const StudentProfile = ({ student }) => {
  const { t } = useTranslation()

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t('common.noData')}</p>
      </div>
    )
  }

  const getFeeStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'success'
      case 'unpaid': return 'danger'
      case 'partial': return 'warning'
      default: return 'default'
    }
  }

  const personalInfo = [
    { icon: FaUser, label: t('students.fullName'), value: student.fullName },
    { icon: FaUser, label: t('students.fatherName'), value: student.fatherName },
    { icon: FaIdCard, label: t('students.nationalId'), value: student.nationalId },
    { icon: FaIdCard, label: t('students.fatherNationalId'), value: student.fatherNationalId || 'N/A' },
    { icon: FaCalendarAlt, label: t('students.joinDate'), value: formatDate(student.joinDate) }
  ]

  const contactInfo = [
    { icon: FaPhone, label: t('students.studentMobile'), value: student.studentMobile },
    { icon: FaPhone, label: t('students.parentMobile'), value: student.parentMobile || 'N/A' }
  ]

  const addressInfo = [
    { icon: FaMapMarkerAlt, label: t('students.province'), value: student.province },
    { icon: FaMapMarkerAlt, label: t('students.district'), value: student.district },
    { icon: FaMapMarkerAlt, label: t('students.area'), value: student.area || 'N/A' },
    { icon: FaMapMarkerAlt, label: t('students.village'), value: student.village || 'N/A' }
  ]

  const hostelInfo = [
    { icon: FaBed, label: t('rooms.roomNumber'), value: student.roomNumber },
    { icon: FaBed, label: t('rooms.roomType'), value: student.roomType },
    { icon: FaMoneyBillWave, label: t('finance.monthlyFee'), value: formatCurrency(student.monthlyFee) },
    { icon: FaFileInvoiceDollar, label: t('finance.feeStatus'), value: '' }
  ]

  const renderInfoSection = (title, items) => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-start">
            
            <div className="flex mt-1">
              <item.icon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">{item.label}</p>
              {item.value ? (
                <p className="mt-1 text-sm text-gray-900">{item.value}</p>
              ) : item.label === t('finance.feeStatus') ? (
                <div className="mt-1">
                  <Badge variant={getFeeStatusColor(student.feeStatus)}>
                    {t(`status.${student.feeStatus}`)}
                  </Badge>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{student.fullName}</h2>
            <p className="text-gray-600">{student.fatherName}</p>
          </div>
          <div className="text-right">
            <Badge variant={getFeeStatusColor(student.feeStatus)} size="large">
              {t(`status.${student.feeStatus}`)}
            </Badge>
            <p className="text-sm text-gray-500 mt-2">Student ID: #{student.id}</p>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderInfoSection(t('students.personalInformation'), personalInfo)}
        {renderInfoSection(t('students.contactInformation'), contactInfo)}
        {renderInfoSection(t('students.addressInformation'), addressInfo)}
        {renderInfoSection(t('students.hostelInformation'), hostelInfo)}
      </div>

      {/* Fee History */}
      {student.feeHistory && student.feeHistory.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('finance.feeHistory')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t('common.date')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t('finance.amount')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t('finance.paymentMethod')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t('finance.receiptNumber')}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t('common.status')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {student.feeHistory.map((fee, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4">{formatDate(fee.date)}</td>
                    <td className="px-6 py-4">{formatCurrency(fee.amount)}</td>
                    <td className="px-6 py-4">{fee.paymentMethod}</td>
                    <td className="px-6 py-4 font-mono">{fee.receiptNumber}</td>
                    <td className="px-6 py-4">
                      <Badge variant={getFeeStatusColor(fee.status)}>
                        {t(`status.${fee.status}`)}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentProfile