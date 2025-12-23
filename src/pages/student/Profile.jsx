import React from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import { 
  FaUser, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaIdCard, 
  FaCalendarAlt,
  FaMoneyBillWave,
  FaBed,
  FaEdit
} from 'react-icons/fa'
import { formatDate } from '../../utils/helpers'

const StudentProfile = () => {
  const { t } = useTranslation()

  // Mock student data
  const student = {
    id: 1,
    fullName: 'Ahmad Khan',
    fatherName: 'Mohammad Khan',
    province: 'Kabul',
    district: 'District 1',
    area: 'Central',
    village: 'Karte Parwan',
    nationalId: '1234567890',
    studentMobile: '0700123456',
    parentMobile: '0700987654',
    fatherNationalId: '0987654321',
    roomNumber: '101',
    roomType: 'Single AC',
    monthlyFee: 5000,
    feeStatus: 'paid',
    joinDate: '2024-01-15',
    emergencyContact: '0700112233',
    bloodGroup: 'O+',
    allergies: 'None',
    specialRequirements: 'Vegetarian diet'
  }

  const personalInfo = [
    { icon: FaUser, label: t('students.fullName'), value: student.fullName },
    { icon: FaUser, label: t('students.fatherName'), value: student.fatherName },
    { icon: FaIdCard, label: t('students.nationalId'), value: student.nationalId },
    { icon: FaIdCard, label: t('students.fatherNationalId'), value: student.fatherNationalId },
    { icon: FaCalendarAlt, label: t('students.joinDate'), value: formatDate(student.joinDate) }
  ]

  const contactInfo = [
    { icon: FaPhone, label: t('students.studentMobile'), value: student.studentMobile },
    { icon: FaPhone, label: t('students.parentMobile'), value: student.parentMobile },
    { icon: FaPhone, label: t('students.emergencyContact'), value: student.emergencyContact }
  ]

  const addressInfo = [
    { icon: FaMapMarkerAlt, label: t('students.province'), value: student.province },
    { icon: FaMapMarkerAlt, label: t('students.district'), value: student.district },
    { icon: FaMapMarkerAlt, label: t('students.area'), value: student.area },
    { icon: FaMapMarkerAlt, label: t('students.village'), value: student.village }
  ]

  const hostelInfo = [
    { icon: FaBed, label: t('rooms.roomNumber'), value: student.roomNumber },
    { icon: FaBed, label: t('rooms.roomType'), value: student.roomType },
    { icon: FaMoneyBillWave, label: t('finance.monthlyFee'), value: `${student.monthlyFee} AFN` }
  ]

  const medicalInfo = [
    { label: t('profile.bloodGroup'), value: student.bloodGroup },
    { label: t('profile.allergies'), value: student.allergies },
    { label: t('profile.specialRequirements'), value: student.specialRequirements }
  ]

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('common.profile')}</h1>
            <p className="text-gray-600">{t('profile.yourPersonalInformation')}</p>
          </div>
          
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <FaEdit className="w-4 h-4" />
            <span>{t('common.edit')}</span>
          </button>
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <FaUser className="w-12 h-12 text-blue-600" />
            </div>
            
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{student.fullName}</h2>
              <p className="text-gray-600">{student.fatherName}</p>
              
              <div className="flex flex-wrap gap-4 mt-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">{t('profile.studentId')}</p>
                  <p className="font-mono">#{student.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{t('rooms.room')}</p>
                  <p className="font-medium">Room {student.roomNumber}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{t('profile.status')}</p>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {t('status.active')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Information Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('students.personalInformation')}
            </h3>
            <div className="space-y-4">
              {personalInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <info.icon className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">{info.label}</p>
                    <p className="mt-1 text-sm text-gray-900">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('students.contactInformation')}
            </h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <info.icon className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">{info.label}</p>
                    <p className="mt-1 text-sm text-gray-900">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('students.addressInformation')}
            </h3>
            <div className="space-y-4">
              {addressInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <info.icon className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">{info.label}</p>
                    <p className="mt-1 text-sm text-gray-900">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hostel Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {t('students.hostelInformation')}
            </h3>
            <div className="space-y-4">
              {hostelInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 mt-1">
                    <info.icon className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-500">{info.label}</p>
                    <p className="mt-1 text-sm text-gray-900">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Medical Information */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('profile.medicalInformation')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {medicalInfo.map((info, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-600">{info.label}</p>
                <p className="mt-2 text-lg font-medium text-gray-900">{info.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Documents Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {t('profile.documents')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{t('profile.nationalId')}</p>
                  <p className="text-sm text-gray-600">Uploaded: 2024-01-15</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                  {t('profile.verified')}
                </span>
              </div>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{t('profile.studentIdCard')}</p>
                  <p className="text-sm text-gray-600">Uploaded: 2024-01-16</p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                  {t('profile.verified')}
                </span>
              </div>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{t('profile.photos')}</p>
                  <p className="text-sm text-gray-600">3 photos uploaded</p>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                  {t('profile.pending')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

export default StudentProfile