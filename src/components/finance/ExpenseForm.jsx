import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Input from '../common/Input'
import Select from '../common/Select'
import { EXPENSE_CATEGORIES } from '../../utils/constants'

const ExpenseForm = ({ onSubmit, initialData = {}, onCancel }) => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    receiptNumber: '',
    notes: '',
    ...initialData
  })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.category) {
      newErrors.category = t('validation.required')
    }
    
    if (!formData.description?.trim()) {
      newErrors.description = t('validation.required')
    }
    
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = t('validation.positiveNumber')
    }
    
    if (!formData.date) {
      newErrors.date = t('validation.required')
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit({
        ...formData,
        amount: parseFloat(formData.amount)
      })
      resetForm()
    }
  }

  const resetForm = () => {
    setFormData({
      category: '',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      receiptNumber: '',
      notes: ''
    })
    setErrors({})
  }

  const generateReceiptNumber = () => {
    const timestamp = Date.now()
    const random = Math.floor(Math.random() * 1000)
    return `EXP-${timestamp}-${random}`
  }

  const handleGenerateReceipt = () => {
    setFormData(prev => ({
      ...prev,
      receiptNumber: generateReceiptNumber()
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label={t('finance.expenseCategory')}
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          options={EXPENSE_CATEGORIES}
          error={errors.category}
          required
        />
        
        <Input
          label={t('finance.amount')}
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData({...formData, amount: e.target.value})}
          error={errors.amount}
          required
          min="0"
          step="0.01"
        />
        
        <Input
          label={t('common.description')}
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          error={errors.description}
          required
          placeholder={t('finance.expenseDescription')}
        />
        
        <Input
          label={t('common.date')}
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          error={errors.date}
          required
        />
        
        <div className="md:col-span-2">
          <div className="flex gap-2">
            <Input
              label={t('finance.receiptNumber')}
              value={formData.receiptNumber}
              onChange={(e) => setFormData({...formData, receiptNumber: e.target.value})}
              placeholder="EXP-XXXXXX"
              className="flex-1"
            />
            <button
              type="button"
              onClick={handleGenerateReceipt}
              className="mt-6 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              {t('finance.generateReceipt')}
            </button>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <Input
            label={t('common.notes')}
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
            placeholder={t('finance.expenseNotes')}
            multiline
            rows={3}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t">
        {onCancel && (
          <button
            type="button"
            onClick={() => {
              resetForm()
              onCancel()
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            {t('common.cancel')}
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {initialData.id ? t('common.update') : t('common.add')} {t('common.expense')}
        </button>
      </div>
    </form>
  )
}

export default ExpenseForm