import React from 'react'
import { useTranslation } from 'react-i18next'
import PageWrapper from '../../components/layout/PageWrapper'
import QuickActions from '../../components/dashboard/QuickActions'
import FeeStatusBadge from '../../components/finance/FeeStatusBadge'
import { 
  FaUser, 
  FaMoneyBillWave, 
  FaCalendarAlt, 
  FaBell,
  FaExclamationTriangle,
  FaCheckCircle
} from 'react-icons/fa'
import { formatCurrency, formatDate } from '../../utils/helpers'

const StudentDashboard = () => {
  const { t } = useTranslation()

  // Mock student data
  const studentData = {
    name: 'Ahmad Khan',
    roomNumber: '101',
    monthlyFee: 5000,
    feeStatus: 'paid',
    nextPaymentDate: '2025-04-01',
    outstandingBalance: 0,
    lastPayment: '2025-03-15',
    lastPaymentAmount: 5000
  }

  const recentActivities = [
    { id: 1, action: t('finance.feePaid'), amount: 5000, date: '2025-03-15', status: 'completed' },
    { id: 2, action: t('notifications.paymentReminder'), date: '2025-03-10', status: 'read' },
    { id: 3, action: t('food.mealScheduleUpdated'), date: '2025-03-05', status: 'read' },
    { id: 4, action: t('notifications.complaintSubmitted'), date: '2025-03-01', status: 'resolved' }
  ]

  const upcomingEvents = [
    { id: 1, title: t('finance.nextPayment'), date: '2025-04-01', description: t('finance.monthlyFeeDue') },
    { id: 2, title: t('food.specialMeal'), date: '2025-03-20', description: t('food.eidSpecial') },
    { id: 3, title: t('common.hostelMeeting'), date: '2025-03-25', description: t('common.monthlyMeeting') }
  ]

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient from-blue-600 to-blue-800 rounded-lg shadow text-[#4f4f4f] p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">{t('common.welcome')}, {studentData.name}!</h1>
              <p className="text-[#4b4a4a] mt-2">{t('dashboard.studentWelcomeMessage')}</p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-[#6f6d6d] bg-opacity-20 rounded-full flex items-center justify-center">
                  <FaUser className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium">Room {studentData.roomNumber}</p>
                  <p className="text-sm text-blue-200">{t('dashboard.yourRoom')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('finance.monthlyFee')}</p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {formatCurrency(studentData.monthlyFee)}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-blue-400" />
            </div>
            <div className="mt-4">
              <FeeStatusBadge status={studentData.feeStatus} />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('finance.nextPayment')}</p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {formatDate(studentData.nextPaymentDate)}
                </p>
              </div>
              <FaCalendarAlt className="w-8 h-8 text-green-400" />
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-gray-600">
                <FaBell className="w-4 h-4 mr-2" />
                <span>{t('dashboard.daysLeft')}: 15</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{t('finance.lastPayment')}</p>
                <p className="text-2xl font-bold text-purple-600 mt-2">
                  {formatCurrency(studentData.lastPaymentAmount)}
                </p>
              </div>
              <FaCheckCircle className="w-8 h-8 text-purple-400" />
            </div>
            <div className="mt-4">
              <p className="text-sm text-gray-600">{formatDate(studentData.lastPayment)}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions role="student" />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t('dashboard.recentActivities')}
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start justify-between p-3 hover:bg-gray-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.status === 'completed' ? 'bg-green-100' :
                      activity.status === 'read' ? 'bg-blue-100' : 'bg-yellow-100'
                    }`}>
                      {activity.status === 'completed' ? (
                        <FaCheckCircle className="w-4 h-4 text-green-600" />
                      ) : activity.status === 'read' ? (
                        <FaBell className="w-4 h-4 text-blue-600" />
                      ) : (
                        <FaExclamationTriangle className="w-4 h-4 text-yellow-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{formatDate(activity.date)}</p>
                    </div>
                  </div>
                  {activity.amount && (
                    <span className="font-medium text-green-600">+{formatCurrency(activity.amount)}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t('dashboard.upcomingEvents')}
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">{event.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-blue-600">{formatDate(event.date)}</p>
                      <div className="flex items-center gap-1 text-xs text-yellow-600 mt-1">
                        <FaCalendarAlt className="w-3 h-3" />
                        <span>{t('dashboard.upcoming')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fee Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t('finance.feeSummary')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-900">{t('finance.currentStatus')}</h3>
              <div className="mt-2">
                <FeeStatusBadge status={studentData.feeStatus} size="large" />
              </div>
              <p className="text-sm text-blue-700 mt-2">
                {studentData.feeStatus === 'paid' 
                  ? t('finance.feePaidMessage')
                  : t('finance.feePendingMessage')}
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-900">{t('finance.outstandingBalance')}</h3>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {formatCurrency(studentData.outstandingBalance)}
              </p>
              <p className="text-sm text-green-700 mt-2">
                {studentData.outstandingBalance === 0
                  ? t('finance.noOutstandingBalance')
                  : t('finance.outstandingBalanceMessage')}
              </p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-medium text-yellow-900">{t('finance.nextPayment')}</h3>
              <p className="text-2xl font-bold text-yellow-600 mt-2">
                {formatDate(studentData.nextPaymentDate)}
              </p>
              <p className="text-sm text-yellow-700 mt-2">
                {t('finance.nextPaymentMessage')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

export default StudentDashboard