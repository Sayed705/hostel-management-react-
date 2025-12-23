import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import StatCard from "../../components/dashboard/StatCard";
import QuickActions from "../../components/dashboard/QuickActions";
import IncomeExpenseChart from "../../components/dashboard/IncomeExpenseChart";
import {
  FaUsers,
  FaBed,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaChartLine,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useStudentStore } from "../../store/studentStore";
import { useFinanceStore } from "../../store/financeStore";
import { formatCurrency } from "../../utils/helpers";

const AdminDashboard = () => {
  const { t } = useTranslation();
  const { getStatistics } = useStudentStore();
  const { getFinancialSummary, getMonthlyReport } = useFinanceStore();

  const [stats, setStats] = useState({
    totalStudents: 0,
    activeStudents: 0,
    totalRooms: 12,
    availableRooms: 8,
    totalIncome: 0,
    totalExpenses: 0,
    pendingFees: 0,
  });

  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data loading
    setTimeout(() => {
      const studentStats = getStatistics();
      const financeSummary = getFinancialSummary();
      const monthlyReport = getMonthlyReport();

      setStats({
        totalStudents: studentStats.total,
        activeStudents: studentStats.active,
        totalRooms: 12,
        availableRooms: 8,
        totalIncome: financeSummary.totalIncome,
        totalExpenses: financeSummary.totalExpenses,
        pendingFees: financeSummary.pendingFees,
      });

      // Prepare chart data
      setChartData({
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "jul"],
        datasets: [
          {
            label: t("finance.income"),
            data: [50000, 55000, 60000, 58000, 62000, 65000, 70000],
            backgroundColor: "rgba(34, 197, 94, 0.5)",
            borderColor: "rgb(34, 197, 94)",
            borderWidth: 2,
          },
          {
            label: t("finance.expenses"),
            data: [40000, 42000, 45000, 43000, 46000, 48000, 55000],
            backgroundColor: "rgba(239, 68, 68, 0.5)",
            borderColor: "rgb(239, 68, 68)",
            borderWidth: 2,
          },
        ],
      });

      setLoading(false);
    }, 1000);
  }, []);

  const statCards = [
    {
      title: t("students.totalStudents"),
      value: stats.totalStudents,
      icon: <FaUsers className="w-6 h-6" />,
      color: "blue",
      trend: 12,
    },
    {
      title: t("rooms.availableRooms"),
      value: stats.availableRooms,
      icon: <FaBed className="w-6 h-6" />,
      color: "green",
      trend: -5,
    },
    {
      title: t("finance.totalIncome"),
      value: stats.totalIncome,
      icon: <FaMoneyBillWave className="w-6 h-6" />,
      color: "purple",
      format: "currency",
      trend: 8,
    },
    {
      title: t("finance.pendingFees"),
      value: stats.pendingFees,
      icon: <FaExclamationTriangle className="w-6 h-6" />,
      color: "red",
      trend: -3,
    },
  ];

  const recentActivities = [
    {
      id: 1,
      user: "Sadat",
      action: t("notifications.newStudent"),
      time: "10 min ago",
    },
    {
      id: 2,
      user: "Amin",
      action: t("finance.feeCollected"),
      time: "30 min ago",
    },
    {
      id: 3,
      user: "System",
      action: t("notifications.roomFull"),
      time: "1 hour ago",
    },
    {
      id: 4,
      user: "Ahmed Khan",
      action: t("notifications.complaintSubmitted"),
      time: "2 hours ago",
    },
  ];

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t("dashboard.overview")}
          </h1>
          <p className="text-gray-600">{t("dashboard.welcomeMessage")}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Chart */}
          <div className="lg:col-span-2 w-full">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {t("finance.incomeVsExpenses")}
              </h2>
              {chartData ? (
                <div className="h-64">
                  <IncomeExpenseChart data={chartData} />
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center">
                  <div className="text-gray-500">{t("common.loading")}</div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Quick Actions & Recent Activities */}
          <div className="space-y-6">
            {/* <QuickActions role="admin" /> */}

            {/* Recent Activities */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {t("dashboard.recentActivities")}
              </h2>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <FaCalendarAlt className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {activity.user}
                      </p>
                      <p className="text-sm text-gray-600">{activity.action}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <QuickActions role="admin" />
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.totalIncome")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {formatCurrency(stats.totalIncome)}
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-green-500" />
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-green-600">↑ 8%</span>
                <span className="text-gray-500 ml-2">
                  {t("dashboard.fromLastMonth")}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.totalExpenses")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  {formatCurrency(stats.totalExpenses)}
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-red-500" />
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-red-600">↑ 5%</span>
                <span className="text-gray-500 ml-2">
                  {t("dashboard.fromLastMonth")}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.netBalance")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {formatCurrency(stats.totalIncome - stats.totalExpenses)}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-blue-500" />
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="text-blue-600">↑ 12%</span>
                <span className="text-gray-500 ml-2">
                  {t("dashboard.fromLastMonth")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default AdminDashboard;
