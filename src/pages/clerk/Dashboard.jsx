import React from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import StatCard from "../../components/dashboard/StatCard";
import QuickActions from "../../components/dashboard/QuickActions";
import {
  FaMoneyBillWave,
  FaFileInvoiceDollar,
  FaCalendarAlt,
  FaExclamationTriangle,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";

const ClerkDashboard = () => {
  const { t } = useTranslation();

  const stats = {
    pendingFees: 8,
    collectedToday: 15000,
    totalExpenses: 25000,
    upcomingPayments: 12,
  };

  const recentActivities = [
    {
      id: 1,
      user: "Ahmad Khan",
      action: t("finance.feePaid"),
      amount: 5000,
      time: "10 min ago",
    },
    {
      id: 2,
      user: "System",
      action: t("notifications.paymentReminder"),
      time: "30 min ago",
    },
    {
      id: 3,
      user: "Clerk",
      action: t("finance.expenseAdded"),
      amount: 15000,
      time: "1 hour ago",
    },
    {
      id: 4,
      user: "Ali Ahmad",
      action: t("finance.feePaid"),
      amount: 3000,
      time: "2 hours ago",
    },
  ];

  const upcomingPayments = [
    { id: 1, student: "Mohammad Naser", amount: 2500, dueDate: "2025-03-20" },
    { id: 2, student: "Hassan Ali", amount: 3000, dueDate: "2025-03-21" },
    { id: 3, student: "Khalid Noor", amount: 2000, dueDate: "2025-03-22" },
    { id: 4, student: "Jamal Ahmad", amount: 2500, dueDate: "2025-03-23" },
  ];

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t("dashboard.overview")}
          </h1>
          <p className="text-gray-600">{t("dashboard.clerkWelcome")}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title={t("finance.pendingFees")}
            value={stats.pendingFees}
            icon={<FaMoneyBillWave className="w-6 h-6" />}
            color="red"
          />

          <StatCard
            title={t("finance.collectedToday")}
            value={stats.collectedToday}
            icon={<FaFileInvoiceDollar className="w-6 h-6" />}
            color="green"
            format="currency"
          />

          <StatCard
            title={t("finance.totalExpenses")}
            value={stats.totalExpenses}
            icon={<FaChartLine className="w-6 h-6" />}
            color="blue"
            format="currency"
          />

          <StatCard
            title={t("finance.upcomingPayments")}
            value={stats.upcomingPayments}
            icon={<FaCalendarAlt className="w-6 h-6" />}
            color="yellow"
          />
        </div>

        {/* Quick Actions */}
        <QuickActions role="clerk" />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t("dashboard.recentActivities")}
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <FaUsers className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {activity.user}
                      </p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {activity.amount && (
                      <p className="font-medium text-green-600">
                        {activity.amount} AFN
                      </p>
                    )}
                    <span className="text-xs text-gray-500">
                      {activity.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Payments */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {t("finance.upcomingPayments")}
            </h2>
            <div className="space-y-4">
              {upcomingPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {payment.student}
                    </p>
                    <p className="text-sm text-gray-600">
                      Due: {payment.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-red-600">
                      {payment.amount} AFN
                    </p>
                    <div className="flex items-center gap-1 text-xs text-yellow-600">
                      <FaExclamationTriangle className="w-3 h-3" />
                      <span>3 days left</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.todaysCollection")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  15,000 AFN
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.todaysExpenses")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  8,500 AFN
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.netDaily")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  6,500 AFN
                </p>
              </div>
              <FaCalendarAlt className="w-8 h-8 text-blue-500" />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ClerkDashboard;
