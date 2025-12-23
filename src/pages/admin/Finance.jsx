import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import FeeStatusBadge from '../../components/finance/FeeStatusBadge'
import CollectFeeModal from '../../components/finance/CollectFeeModal'
import ExpenseForm from '../../components/finance/ExpenseForm'
import Reports from '../../components/finance/Reports'
import { 
  FaMoneyBillWave, 
  FaFileInvoiceDollar, 
  FaChartLine, 
  FaDownload,
  FaFilter,
  FaCalendarAlt
} from 'react-icons/fa'
import { useFinanceStore } from '../../store/financeStore'
import { useStudentStore } from '../../store/studentStore'
import { formatCurrency, formatDate } from '../../utils/helpers'

const AdminFinance = () => {
  const { t } = useTranslation()
  const { fees, expenses, getFinancialSummary, getMonthlyReport } = useFinanceStore()
  const { students } = useStudentStore()
  
  const [selectedTab, setSelectedTab] = useState('overview')
  const [isCollectFeeModalOpen, setIsCollectFeeModalOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [reportType, setReportType] = useState('monthly')
  const [reportData, setReportData] = useState([])
  const [reportSummary, setReportSummary] = useState({})

  useEffect(() => {
    // Load initial data
    const summary = getFinancialSummary()
    const monthlyReport = getMonthlyReport()
    
    setReportSummary(summary)
    setReportData(monthlyReport.expenses || [])
  }, [])

  const handleCollectFee = (feeData) => {
    console.log('Collecting fee:', feeData)
    setIsCollectFeeModalOpen(false)
    setSelectedStudent(null)
  }

  const handleAddExpense = (expenseData) => {
    console.log('Adding expense:', expenseData)
  }

  const financialSummary = {
    totalIncome: 150000,
    totalExpenses: 120000,
    netBalance: 30000,
    pendingFees: 5,
    totalFeesCollected: 45
  }

  const recentTransactions = [
    { id: 1, type: 'income', description: 'Monthly Fee - Ahmad Khan', amount: 5000, date: '2025-03-15', status: 'completed' },
    { id: 2, type: 'expense', description: 'Food Supplies', amount: 15000, date: '2025-03-14', category: 'food' },
    { id: 3, type: 'income', description: 'Monthly Fee - Ali Ahmad', amount: 3000, date: '2025-03-14', status: 'completed' },
    { id: 4, type: 'expense', description: 'Electricity Bill', amount: 8000, date: '2025-03-13', category: 'utilities' },
    { id: 5, type: 'income', description: 'Monthly Fee - Mohammad Naser', amount: 2500, date: '2025-03-12', status: 'completed' }
  ]

  const studentsWithFees = students.map(student => ({
    ...student,
    outstandingBalance: student.monthlyFee - (student.feeStatus === 'paid' ? student.monthlyFee : 0)
  }))

  const tabs = [
    { id: 'overview', label: t('dashboard.overview') },
    { id: 'fees', label: t('finance.feeCollection') },
    { id: 'expenses', label: t('common.expenses') },
    { id: 'reports', label: t('common.reports') }
  ]

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('common.finance')}</h1>
            <p className="text-gray-600">{t('finance.manageFinances')}</p>
          </div>
          
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FaDownload className="w-4 h-4" />
              <span>{t('finance.exportData')}</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  selectedTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content based on selected tab */}
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* Financial Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.totalIncome')}</p>
                    <p className="text-2xl font-bold text-green-600 mt-2">
                      {formatCurrency(financialSummary.totalIncome)}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <FaMoneyBillWave className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <span className="text-green-600">↑ 8%</span>
                    <span className="text-gray-500 ml-2">{t('dashboard.fromLastMonth')}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.totalExpenses')}</p>
                    <p className="text-2xl font-bold text-red-600 mt-2">
                      {formatCurrency(financialSummary.totalExpenses)}
                    </p>
                  </div>
                  <div className="p-3 bg-red-100 rounded-full">
                    <FaMoneyBillWave className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <span className="text-red-600">↑ 5%</span>
                    <span className="text-gray-500 ml-2">{t('dashboard.fromLastMonth')}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.netBalance')}</p>
                    <p className="text-2xl font-bold text-blue-600 mt-2">
                      {formatCurrency(financialSummary.netBalance)}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <FaChartLine className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <span className="text-blue-600">↑ 12%</span>
                    <span className="text-gray-500 ml-2">{t('dashboard.fromLastMonth')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  {t('finance.recentTransactions')}
                </h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.date')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.description')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.category')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.amount')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.status')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentTransactions.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          {formatDate(transaction.date)}
                        </td>
                        <td className="px-6 py-4">
                          {transaction.description}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            transaction.type === 'income' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {transaction.category || transaction.type}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            transaction.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'fees' && (
          <div className="space-y-6">
            {/* Fee Collection Header */}
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900">
                {t('finance.feeCollection')}
              </h2>
              <div className="flex gap-3">
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>{t('common.all')}</option>
                  <option>{t('status.paid')}</option>
                  <option>{t('status.unpaid')}</option>
                  <option>{t('status.partial')}</option>
                </select>
              </div>
            </div>

            {/* Students with Fees */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('students.fullName')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('rooms.room')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.monthlyFee')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.feeStatus')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.outstandingBalance')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.actions')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {studentsWithFees.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="font-medium">{student.fullName}</div>
                            <div className="text-sm text-gray-500">{student.fatherName}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          Room {student.roomNumber}
                        </td>
                        <td className="px-6 py-4">
                          {formatCurrency(student.monthlyFee)}
                        </td>
                        <td className="px-6 py-4">
                          <FeeStatusBadge status={student.feeStatus} />
                        </td>
                        <td className="px-6 py-4">
                          <span className={`font-medium ${
                            student.outstandingBalance > 0 ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {formatCurrency(student.outstandingBalance)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => {
                              setSelectedStudent(student)
                              setIsCollectFeeModalOpen(true)
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            {t('finance.collectFee')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Fee Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.totalFeesDue')}</p>
                    <p className="text-2xl font-bold text-red-600 mt-2">
                      {formatCurrency(
                        studentsWithFees.reduce((sum, student) => sum + student.outstandingBalance, 0)
                      )}
                    </p>
                  </div>
                  <FaFileInvoiceDollar className="w-8 h-8 text-red-400" />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.feesCollected')}</p>
                    <p className="text-2xl font-bold text-green-600 mt-2">
                      {formatCurrency(
                        studentsWithFees
                          .filter(s => s.feeStatus === 'paid')
                          .reduce((sum, student) => sum + student.monthlyFee, 0)
                      )}
                    </p>
                  </div>
                  <FaMoneyBillWave className="w-8 h-8 text-green-400" />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t('finance.pendingFees')}</p>
                    <p className="text-2xl font-bold text-yellow-600 mt-2">
                      {studentsWithFees.filter(s => s.feeStatus !== 'paid').length}
                    </p>
                  </div>
                  <FaCalendarAlt className="w-8 h-8 text-yellow-400" />
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'expenses' && (
          <div className="space-y-6">
            {/* Expense Management */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {t('finance.addExpense')}
              </h2>
              <ExpenseForm onSubmit={handleAddExpense} />
            </div>

            {/* Recent Expenses */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  {t('finance.recentExpenses')}
                </h2>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.date')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.description')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.category')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('finance.amount')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        {t('common.actions')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {expenses.slice(0, 10).map((expense) => (
                      <tr key={expense.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          {formatDate(expense.date)}
                        </td>
                        <td className="px-6 py-4">
                          {expense.description}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                            {expense.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-red-600 font-medium">
                          -{formatCurrency(expense.amount)}
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-800">
                            {t('common.edit')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedTab === 'reports' && (
          <Reports
            type={reportType}
            data={reportData}
            summary={reportSummary}
            onFilterChange={(filter) => {
              console.log('Filter changed:', filter)
            }}
          />
        )}
      </div>

      {/* Collect Fee Modal */}
      <CollectFeeModal
        isOpen={isCollectFeeModalOpen}
        onClose={() => {
          setIsCollectFeeModalOpen(false)
          setSelectedStudent(null)
        }}
        onSubmit={handleCollectFee}
        student={selectedStudent}
        outstandingBalance={selectedStudent?.outstandingBalance || 0}
      />
    </PageWrapper>
  )
}

export default AdminFinance