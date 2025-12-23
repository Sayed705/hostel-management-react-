import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaEdit, FaTrash, FaEye, FaPhone, FaIdCard } from 'react-icons/fa'
import Table from '../common/Table'
import Badge from '../common/Badge'
import { formatDate, formatCurrency } from '../../utils/helpers'

const StudentTable = ({ 
  students, 
  onEdit, 
  onDelete, 
  onView, 
  loading = false,
  onSort,
  sortField,
  sortDirection
}) => {
  const { t } = useTranslation()

  const getFeeStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'success'
      case 'unpaid': return 'danger'
      case 'partial': return 'warning'
      default: return 'default'
    }
  }

  const columns = [
    {
      field: 'id',
      header: 'ID',
      sortable: true,
      render: (value) => <span className="font-mono">#{value}</span>
    },
    {
      field: 'fullName',
      header: t('students.fullName'),
      sortable: true,
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500">{row.fatherName}</div>
        </div>
      )
    },
    {
      field: 'nationalId',
      header: t('students.nationalId'),
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaIdCard className="w-4 h-4 text-gray-400" />
          <span className="font-mono">{value}</span>
        </div>
      )
    },
    {
      field: 'studentMobile',
      header: t('students.studentMobile'),
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaPhone className="w-4 h-4 text-gray-400" />
          <span>{value}</span>
        </div>
      )
    },
    {
      field: 'roomNumber',
      header: t('rooms.room'),
      sortable: true,
      render: (value) => (
        <Badge variant="primary">
          Room {value}
        </Badge>
      )
    },
    {
      field: 'feeStatus',
      header: t('finance.feeStatus'),
      sortable: true,
      render: (value) => (
        <Badge variant={getFeeStatusColor(value)}>
          {t(`status.${value}`)}
        </Badge>
      )
    },
    {
      field: 'monthlyFee',
      header: t('finance.monthlyFee'),
      sortable: true,
      render: (value) => formatCurrency(value)
    },
    {
      field: 'actions',
      header: t('common.actions'),
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onView && onView(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title={t('common.view')}
          >
            <FaEye className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit && onEdit(row)}
            className="p-1 text-green-600 hover:bg-green-50 rounded"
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

  const tableData = students.map(student => ({
    ...student,
    id: student.id || student._id
  }))

  return (
    <Table
      columns={columns}
      data={tableData}
      loading={loading}
      onSort={onSort}
      sortField={sortField}
      sortDirection={sortDirection}
      onRowClick={onView}
    />
  )
}

export default StudentTable