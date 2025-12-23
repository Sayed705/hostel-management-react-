import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaEdit, FaTrash, FaUtensils } from 'react-icons/fa'
import Table from '../common/Table'
import { formatCurrency } from '../../utils/helpers'

const FoodTable = ({ 
  meals = [], 
  onEdit, 
  onDelete, 
  loading = false 
}) => {
  const { t } = useTranslation()

  const columns = [
    {
      field: 'day',
      header: t('food.day'),
      sortable: true
    },
    {
      field: 'mealType',
      header: t('food.mealType'),
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaUtensils className="w-4 h-4 text-gray-400" />
          <span className="capitalize">{value}</span>
        </div>
      )
    },
    {
      field: 'menu',
      header: t('food.menu'),
      render: (value) => (
        <div>
          <div className="font-medium">{value}</div>
        </div>
      )
    },
    {
      field: 'time',
      header: t('food.time'),
      sortable: true
    },
    {
      field: 'cost',
      header: t('food.cost'),
      sortable: true,
      render: (value) => value ? formatCurrency(value) : '-'
    },
    {
      field: 'specialDiet',
      header: t('food.specialDiet'),
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {value ? t('common.yes') : t('common.no')}
        </span>
      )
    },
    {
      field: 'actions',
      header: t('common.actions'),
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit && onEdit(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title={t('common.edit')}
          >
            <FaEdit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete && onDelete(row.id)}
            className="p-1 text-red-600 hover:bg-red-50 rounded"
            title={t('common.delete')}
          >
            <FaTrash className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ]

  return (
    <Table
      columns={columns}
      data={meals}
      loading={loading}
      emptyMessage={t('food.noMealsScheduled')}
    />
  )
}

export default FoodTable