import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  FaUserPlus,
  FaMoneyBillWave,
  FaBed,
  FaUtensils,
  FaFileInvoiceDollar,
  FaChartBar,
} from "react-icons/fa";

const QuickActions = ({ role = "admin" }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const adminActions = [
    {
      icon: <FaUserPlus className="w-6 h-6" />,
      label: t("students.addStudent"),
      description: t("students.addStudentDesc"),
      action: () => navigate("/admin/students?add=true"),
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: <FaMoneyBillWave className="w-6 h-6" />,
      label: t("finance.collectFee"),
      description: t("finance.collectFeeDesc"),
      action: () => navigate("/admin/finance"),
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <FaBed className="w-6 h-6" />,
      label: t("rooms.addRoom"),
      description: t("rooms.addRoomDesc"),
      action: () => navigate("/admin/rooms?add=true"),
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: <FaFileInvoiceDollar className="w-6 h-6" />,
      label: t("finance.addExpense"),
      description: t("finance.addExpenseDesc"),
      action: () => navigate("/admin/finance?expense=true"),
      color: "bg-red-100 text-red-600",
    },
    {
      icon: <FaUtensils className="w-6 h-6" />,
      label: t("food.addSchedule"),
      description: t("food.addScheduleDesc"),
      action: () => navigate("/admin/food"),
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: <FaChartBar className="w-6 h-6" />,
      label: t("common.reports"),
      description: t("dashboard.generateReports"),
      action: () => navigate("/admin/reports"),
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

  const clerkActions = [
    {
      icon: <FaMoneyBillWave className="w-6 h-6" />,
      label: t("finance.collectFee"),
      description: t("finance.collectFeeDesc"),
      action: () => navigate("/clerk/collect-fee"),
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <FaFileInvoiceDollar className="w-6 h-6" />,
      label: t("finance.addExpense"),
      description: t("finance.addExpenseDesc"),
      action: () => navigate("/clerk/expenses"),
      color: "bg-red-100 text-red-600",
    },
    {
      icon: <FaUtensils className="w-6 h-6" />,
      label: t("food.updateSchedule"),
      description: t("food.updateScheduleDesc"),
      action: () => navigate("/clerk/food"),
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  const studentActions = [
    {
      icon: <FaFileInvoiceDollar className="w-6 h-6" />,
      label: t("finance.viewFeeStatus"),
      description: t("finance.viewFeeStatusDesc"),
      action: () => navigate("/student/fee-status"),
      color: "bg-green-100 text-green-600",
    },
    {
      icon: <FaUtensils className="w-6 h-6" />,
      label: t("food.viewSchedule"),
      description: t("food.viewScheduleDesc"),
      action: () => navigate("/student/food-schedule"),
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  const actions =
    role === "admin"
      ? adminActions
      : role === "clerk"
      ? clerkActions
      : studentActions;

  return (
    <div className="rounded-lg">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        {t("dashboard.quickActions")}
      </h2>

      <div className=" flex gap-2">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className="text-left p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-full ${action.color}`}>
                {action.icon}
              </div>
              <span className="font-medium text-gray-900">{action.label}</span>
            </div>
            <p className="text-sm text-gray-600">{action.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
