import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaFileExcel,
  FaFilePdf,
  FaPrint,
  FaCalendarAlt,
  FaFilter,
  FaDownload,
} from "react-icons/fa";
import IncomeExpenseChart from "../dashboard/IncomeExpenseChart";
import { formatCurrency, formatDate } from "../../utils/helpers";

const Reports = ({
  type = "daily",
  data = [],
  summary = {},
  onFilterChange,
}) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState({
    startDate: new Date(new Date().setDate(new Date().getDate() - 30))
      .toISOString()
      .split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    category: "all",
  });

  const handleFilterChange = (key, value) => {
    const newFilter = { ...filter, [key]: value };
    setFilter(newFilter);
    onFilterChange && onFilterChange(newFilter);
  };

  const exportToCSV = () => {
    // Implement CSV export logic
    console.log("Exporting to CSV");
  };

  const exportToPDF = () => {
    // Implement PDF export logic
    console.log("Exporting to PDF");
  };

  const printReport = () => {
    window.print();
  };

  const chartData = {
    labels: data.map((item) => formatDate(item.date, "MMM dd")),
    datasets: [
      {
        label: t("finance.income"),
        data: data.map((item) => item.income || 0),
        backgroundColor: "rgba(34, 197, 94, 0.5)",
        borderColor: "rgb(34, 197, 94)",
        borderWidth: 1,
      },
      {
        label: t("finance.expenses"),
        data: data.map((item) => item.expenses || 0),
        backgroundColor: "rgba(239, 68, 68, 0.5)",
        borderColor: "rgb(239, 68, 68)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {type === "daily"
              ? t("finance.dailyReport")
              : type === "weekly"
              ? t("finance.weeklyReport")
              : type === "monthly"
              ? t("finance.monthlyReport")
              : t("finance.financialReport")}
          </h2>
          <p className="text-gray-600">
            {t("finance.reportPeriod")}: {formatDate(filter.startDate)} -{" "}
            {formatDate(filter.endDate)}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <FaFileExcel />
            <span className="hidden sm:inline">Excel</span>
          </button>
          <button
            onClick={exportToPDF}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            <FaFilePdf />
            <span className="hidden sm:inline">PDF</span>
          </button>
          <button
            onClick={printReport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaPrint />
            <span className="hidden sm:inline">{t("common.print")}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center gap-2 mb-4">
          <FaFilter className="text-gray-400" />
          <h3 className="font-medium text-gray-900">{t("common.filter")}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("finance.startDate")}
            </label>
            <input
              type="date"
              value={filter.startDate}
              onChange={(e) => handleFilterChange("startDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("finance.endDate")}
            </label>
            <input
              type="date"
              value={filter.endDate}
              onChange={(e) => handleFilterChange("endDate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("finance.category")}
            </label>
            <select
              value={filter.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">{t("common.all")}</option>
              <option value="income">{t("finance.income")}</option>
              <option value="expense">{t("finance.expenses")}</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => handleFilterChange("reset", true)}
              className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
            >
              {t("common.clear")}
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t("finance.totalIncome")}
              </p>
              <p className="text-2xl font-bold text-green-600 mt-2">
                {formatCurrency(summary.totalIncome || 0)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FaCalendarAlt className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            {t("finance.incomeDescription")}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t("finance.totalExpenses")}
              </p>
              <p className="text-2xl font-bold text-red-600 mt-2">
                {formatCurrency(summary.totalExpenses || 0)}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <FaCalendarAlt className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            {t("finance.expensesDescription")}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                {t("finance.netBalance")}
              </p>
              <p
                className={`text-2xl font-bold mt-2 ${
                  (summary.netBalance || 0) >= 0
                    ? "text-blue-600"
                    : "text-red-600"
                }`}
              >
                {formatCurrency(summary.netBalance || 0)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FaCalendarAlt className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            {t("finance.balanceDescription")}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {t("finance.incomeVsExpenses")}
        </h3>
        <div className="h-80">
          <IncomeExpenseChart data={chartData} />
        </div>
      </div>

      {/* Detailed Report */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">
            {t("finance.detailedReport")}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("common.date")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("finance.description")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("finance.category")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("finance.income")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("finance.expenses")}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  {t("finance.balance")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatDate(item.date)}
                  </td>
                  <td className="px-6 py-4">{item.description}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        item.type === "income"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.type === "income" ? formatCurrency(item.amount) : "-"}
                  </td>
                  <td className="px-6 py-4">
                    {item.type === "expense"
                      ? formatCurrency(item.amount)
                      : "-"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-medium ${
                        item.balance >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {formatCurrency(item.balance)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {data.length === 0 && (
          <div className="text-center py-12">
            <FaDownload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">{t("finance.noDataForPeriod")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
