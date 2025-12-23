import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import Reports from '../../components/finance/Reports'
import { 
  FaFileExcel, 
  FaFilePdf, 
  FaPrint, 
  FaCalendarAlt,
  FaChartBar,
  FaUsers,
  FaBed,
  FaMoneyBillWave
} from 'react-icons/fa'

const AdminReports = () => {
  const { t } = useTranslation()
  const [reportType, setReportType] = useState('financial')
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  })

  const reportTypes = [
    { id: 'financial', label: t('finance.financialReport'), icon: FaMoneyBillWave },
    { id: 'student', label: t('students.studentReport'), icon: FaUsers },
    { id: 'room', label: t('rooms.roomReport'), icon: FaBed },
    { id: 'attendance', label: t('reports.attendance'), icon: FaCalendarAlt },
    { id: 'performance', label: t('reports.performance'), icon: FaChartBar }
  ]

  // Mock report data
  const mockFinancialData = [
    { date: '2025-03-01', description: 'Monthly Fees', type: 'income', amount: 50000, category: 'fees', balance: 50000 },
    { date: '2025-03-02', description: 'Food Supplies', type: 'expense', amount: 15000, category: 'food', balance: 35000 },
    { date: '2025-03-03', description: 'Electricity Bill', type: 'expense', amount: 8000, category: 'utilities', balance: 27000 },
    { date: '2025-03-04', description: 'Additional Fees', type: 'income', amount: 10000, category: 'fees', balance: 37000 },
    { date: '2025-03-05', description: 'Staff Salary', type: 'expense', amount: 20000, category: 'salary', balance: 17000 },
    { date: '2025-03-06', description: 'Maintenance', type: 'expense', amount: 5000, category: 'maintenance', balance: 12000 },
    { date: '2025-03-07', description: 'Late Fees', type: 'income', amount: 3000, category: 'fees', balance: 15000 }
  ]

  const mockFinancialSummary = {
    totalIncome: 63000,
    totalExpenses: 48000,
    netBalance: 15000,
    pendingFees: 5,
    totalFeesCollected: 45
  }

  const renderReportContent = () => {
    switch (reportType) {
      case 'financial':
        return (
          <Reports
            type="monthly"
            data={mockFinancialData}
            summary={mockFinancialSummary}
            onFilterChange={(filter) => {
              console.log('Filter changed:', filter)
            }}
          />
        )
      case 'student':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t('students.studentReport')}
            </h2>
            <p className="text-gray-600">Student report content will be displayed here.</p>
          </div>
        )
      case 'room':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t('rooms.roomReport')}
            </h2>
            <p className="text-gray-600">Room occupancy report will be displayed here.</p>
          </div>
        )
      default:
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t('reports.selectReportType')}
            </h2>
            <p className="text-gray-600">{t('reports.selectReportTypeDescription')}</p>
          </div>
        )
    }
  }

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('common.reports')}</h1>
            <p className="text-gray-600">{t('reports.generateAndViewReports')}</p>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FaFileExcel className="w-4 h-4" />
              <span>Excel</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
              <FaFilePdf className="w-4 h-4" />
              <span>PDF</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FaPrint className="w-4 h-4" />
              <span>{t('common.print')}</span>
            </button>
          </div>
        </div>

        {/* Report Type Selection */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('reports.selectReportType')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {reportTypes.map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  onClick={() => setReportType(type.id)}
                  className={`p-4 border rounded-lg flex flex-col items-center justify-center transition-all ${
                    reportType === type.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <Icon className="w-8 h-8 mb-2" />
                  <span className="text-sm font-medium">{type.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Date Range Selector */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('reports.selectDateRange')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('finance.startDate')}
              </label>
              <input
                type="date"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('finance.endDate')}
              </label>
              <input
                type="date"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => {
                  setDateRange({
                    startDate: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
                    endDate: new Date().toISOString().split('T')[0]
                  })
                }}
                className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
              >
                {t('common.reset')}
              </button>
            </div>
          </div>
        </div>

        {/* Report Content */}
        {renderReportContent()}
      </div>
    </PageWrapper>
  )
}

export default AdminReports