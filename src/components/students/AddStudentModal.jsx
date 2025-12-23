import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Modal from '../common/Modal'
import Input from '../common/Input'
import Select from '../common/Select'
import { PROVINCES, ROOM_TYPES } from '../../utils/constants'
import { validatePhone, validateNationalId } from '../../utils/helpers'

const AddStudentModal = ({ isOpen, onClose, onSubmit, rooms = [] }) => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    province: '',
    district: '',
    area: '',
    village: '',
    nationalId: '',
    studentMobile: '',
    parentMobile: '',
    fatherNationalId: '',
    roomNumber: '',
    roomType: '',
    monthlyFee: '',
    joinDate: new Date().toISOString().split('T')[0]
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = t('validation.required')
    }
    
    if (!formData.fatherName.trim()) {
      newErrors.fatherName = t('validation.required')
    }
    
    if (!formData.nationalId.trim()) {
      newErrors.nationalId = t('validation.required')
    } else if (!validateNationalId(formData.nationalId)) {
      newErrors.nationalId = t('validation.invalidNationalId')
    }
    
    if (!formData.studentMobile.trim()) {
      newErrors.studentMobile = t('validation.required')
    } else if (!validatePhone(formData.studentMobile)) {
      newErrors.studentMobile = t('validation.invalidPhone')
    }
    
    if (formData.parentMobile && !validatePhone(formData.parentMobile)) {
      newErrors.parentMobile = t('validation.invalidPhone')
    }
    
    if (!formData.province) {
      newErrors.province = t('validation.required')
    }
    
    if (!formData.district.trim()) {
      newErrors.district = t('validation.required')
    }
    
    if (!formData.roomNumber) {
      newErrors.roomNumber = t('validation.required')
    }
    
    if (!formData.monthlyFee || parseFloat(formData.monthlyFee) <= 0) {
      newErrors.monthlyFee = t('validation.positiveNumber')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit(formData)
      resetForm()
    }
  }

  const resetForm = () => {
    setFormData({
      fullName: '',
      fatherName: '',
      province: '',
      district: '',
      area: '',
      village: '',
      nationalId: '',
      studentMobile: '',
      parentMobile: '',
      fatherNationalId: '',
      roomNumber: '',
      roomType: '',
      monthlyFee: '',
      joinDate: new Date().toISOString().split('T')[0]
    })
    setErrors({})
  }

  const availableRooms = rooms
    .filter(room => room.status !== 'full')
    .map(room => ({
      value: room.number,
      label: `${t('rooms.room')} ${room.number} (${room.type}) - ${room.availableBeds} ${t('rooms.availableBeds')}`
    }))

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        resetForm()
        onClose()
      }}
      title={t('students.addStudent')}
      size="large"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {t('students.personalInformation')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label={t('students.fullName')}
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                error={errors.fullName}
                required
              />
              
              <Input
                label={t('students.fatherName')}
                value={formData.fatherName}
                onChange={(e) => setFormData({...formData, fatherName: e.target.value})}
                error={errors.fatherName}
                required
              />
              
              <Input
                label={t('students.nationalId')}
                value={formData.nationalId}
                onChange={(e) => setFormData({...formData, nationalId: e.target.value})}
                error={errors.nationalId}
                required
                helperText="10-digit Tazkira number"
              />
              
              <Input
                label={t('students.fatherNationalId')}
                value={formData.fatherNationalId}
                onChange={(e) => setFormData({...formData, fatherNationalId: e.target.value})}
                helperText={t('common.optional')}
              />
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {t('students.contactInformation')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label={t('students.studentMobile')}
                type="tel"
                value={formData.studentMobile}
                onChange={(e) => setFormData({...formData, studentMobile: e.target.value})}
                error={errors.studentMobile}
                required
                placeholder="07XXXXXXXX"
              />
              
              <Input
                label={t('students.parentMobile')}
                type="tel"
                value={formData.parentMobile}
                onChange={(e) => setFormData({...formData, parentMobile: e.target.value})}
                error={errors.parentMobile}
                placeholder="07XXXXXXXX"
              />
            </div>
          </div>

          {/* Address Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {t('students.addressInformation')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label={t('students.province')}
                value={formData.province}
                onChange={(e) => setFormData({...formData, province: e.target.value})}
                options={PROVINCES}
                error={errors.province}
                required
              />
              
              <Input
                label={t('students.district')}
                value={formData.district}
                onChange={(e) => setFormData({...formData, district: e.target.value})}
                error={errors.district}
                required
              />
              
              <Input
                label={t('students.area')}
                value={formData.area}
                onChange={(e) => setFormData({...formData, area: e.target.value})}
              />
              
              <Input
                label={t('students.village')}
                value={formData.village}
                onChange={(e) => setFormData({...formData, village: e.target.value})}
              />
            </div>
          </div>

          {/* Hostel Information */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {t('students.hostelInformation')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label={t('rooms.roomNumber')}
                value={formData.roomNumber}
                onChange={(e) => {
                  const selectedRoom = rooms.find(r => r.number === e.target.value)
                  setFormData({
                    ...formData,
                    roomNumber: e.target.value,
                    roomType: selectedRoom?.type || '',
                    monthlyFee: selectedRoom?.monthlyFee || ''
                  })
                }}
                options={availableRooms}
                error={errors.roomNumber}
                required
              />
              
              <Input
                label={t('rooms.roomType')}
                value={formData.roomType}
                readOnly
              />
              
              <Input
                label={t('finance.monthlyFee')}
                type="number"
                value={formData.monthlyFee}
                onChange={(e) => setFormData({...formData, monthlyFee: e.target.value})}
                error={errors.monthlyFee}
                required
                min="0"
              />
              
              <Input
                label={t('students.joinDate')}
                type="date"
                value={formData.joinDate}
                onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                required
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8 pt-6 border-t">
          <button
            type="button"
            onClick={() => {
              resetForm()
              onClose()
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            {t('common.cancel')}
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {t('common.add')} {t('common.student')}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddStudentModal