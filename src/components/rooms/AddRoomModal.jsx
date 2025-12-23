import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Modal from '../common/Modal'
import Input from '../common/Input'
import Select from '../common/Select'
import { ROOM_TYPES } from '../../utils/constants'

const AddRoomModal = ({ isOpen, onClose, onSubmit }) => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    number: '',
    type: '',
    capacity: '',
    floor: '',
    building: 'Main',
    monthlyFee: '',
    amenities: [],
    status: 'available'
  })
  const [errors, setErrors] = useState({})
  const [newAmenity, setNewAmenity] = useState('')

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.number.trim()) {
      newErrors.number = t('validation.required')
    }
    
    if (!formData.type) {
      newErrors.type = t('validation.required')
    }
    
    if (!formData.capacity || parseInt(formData.capacity) <= 0) {
      newErrors.capacity = t('validation.positiveNumber')
    }
    
    if (!formData.monthlyFee || parseFloat(formData.monthlyFee) <= 0) {
      newErrors.monthlyFee = t('validation.positiveNumber')
    }
    
    if (!formData.floor) {
      newErrors.floor = t('validation.required')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit({
        ...formData,
        capacity: parseInt(formData.capacity),
        monthlyFee: parseFloat(formData.monthlyFee),
        currentOccupancy: 0
      })
      resetForm()
    }
  }

  const resetForm = () => {
    setFormData({
      number: '',
      type: '',
      capacity: '',
      floor: '',
      building: 'Main',
      monthlyFee: '',
      amenities: [],
      status: 'available'
    })
    setErrors({})
    setNewAmenity('')
  }

  const addAmenity = () => {
    if (newAmenity.trim() && !formData.amenities.includes(newAmenity.trim())) {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, newAmenity.trim()]
      })
      setNewAmenity('')
    }
  }

  const removeAmenity = (amenity) => {
    setFormData({
      ...formData,
      amenities: formData.amenities.filter(a => a !== amenity)
    })
  }

  const buildingOptions = [
    { value: 'Main', label: 'Main Building' },
    { value: 'Annex', label: 'Annex Building' },
    { value: 'New', label: 'New Building' },
    { value: 'Old', label: 'Old Building' }
  ]

  const floorOptions = [
    { value: 'Ground', label: 'Ground Floor' },
    { value: '1', label: '1st Floor' },
    { value: '2', label: '2nd Floor' },
    { value: '3', label: '3rd Floor' },
    { value: '4', label: '4th Floor' }
  ]

  const statusOptions = [
    { value: 'available', label: t('status.available') },
    { value: 'occupied', label: t('status.occupied') },
    { value: 'maintenance', label: t('status.maintenance') },
    { value: 'cleaning', label: t('status.cleaning') }
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        resetForm()
        onClose()
      }}
      title={t('rooms.addRoom')}
      size="medium"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label={t('rooms.roomNumber')}
              value={formData.number}
              onChange={(e) => setFormData({...formData, number: e.target.value})}
              error={errors.number}
              required
              placeholder="e.g., 101, 201A"
            />
            
            <Select
              label={t('rooms.roomType')}
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              options={ROOM_TYPES}
              error={errors.type}
              required
            />
            
            <Input
              label={t('rooms.capacity')}
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({...formData, capacity: e.target.value})}
              error={errors.capacity}
              required
              min="1"
              max="20"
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
            
            <Select
              label={t('rooms.building')}
              value={formData.building}
              onChange={(e) => setFormData({...formData, building: e.target.value})}
              options={buildingOptions}
            />
            
            <Select
              label={t('rooms.floor')}
              value={formData.floor}
              onChange={(e) => setFormData({...formData, floor: e.target.value})}
              options={floorOptions}
              error={errors.floor}
              required
            />
            
            <Select
              label={t('common.status')}
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={statusOptions}
            />
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('rooms.amenities')}
            </label>
            <div className="flex gap-2 mb-4">
              <Input
                value={newAmenity}
                onChange={(e) => setNewAmenity(e.target.value)}
                placeholder={t('rooms.addAmenity')}
                className="flex-1"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
              />
              <button
                type="button"
                onClick={addAmenity}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {t('common.add')}
              </button>
            </div>
            
            {formData.amenities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {formData.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {amenity}
                    <button
                      type="button"
                      onClick={() => removeAmenity(amenity)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">{t('rooms.noAmenities')}</p>
            )}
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
            {t('common.add')} {t('common.room')}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default AddRoomModal