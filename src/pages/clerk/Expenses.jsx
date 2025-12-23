import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import ExpenseForm from "../../components/finance/ExpenseForm";
import { FaPlus, FaSearch, FaFilter, FaChartLine } from "react-icons/fa";
import { formatCurrency, formatDate } from "../../utils/helpers";

const ClerkExpenses = () => {
  const { t } = useTranslation();
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingExpense, setEditingExpense] = useState(null);

  // Mock data
  const expenses = [
    {
      id: 1,
      date: "2025-03-15",
      description: "Food Supplies",
      category: "food",
      amount: 15000,
      receiptNumber: "EXP-001",
    },
    {
      id: 2,
      date: "2025-03-14",
      description: "Electricity Bill",
      category: "utilities",
      amount: 8000,
      receiptNumber: "EXP-002",
    },
    {
      id: 3,
      date: "2025-03-13",
      description: "Cleaning Supplies",
      category: "cleaning",
      amount: 5000,
      receiptNumber: "EXP-003",
    },
    {
      id: 4,
      date: "2025-03-12",
      description: "Internet Bill",
      category: "internet",
      amount: 3000,
      receiptNumber: "EXP-004",
    },
    {
      id: 5,
      date: "2025-03-11",
      description: "Water Bill",
      category: "utilities",
      amount: 2000,
      receiptNumber: "EXP-005",
    },
    {
      id: 6,
      date: "2025-03-10",
      description: "Gas Cylinder",
      category: "utilities",
      amount: 1500,
      receiptNumber: "EXP-006",
    },
  ];

  const categories = [
    "food",
    "utilities",
    "cleaning",
    "internet",
    "maintenance",
    "salary",
    "security",
    "miscellaneous",
  ];

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.receiptNumber.includes(searchTerm);

    const matchesFilter = filter === "all" || expense.category === filter;

    return matchesSearch && matchesFilter;
  });

  const totalExpenses = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );
  const todayExpenses = expenses
    .filter(
      (expense) => expense.date === new Date().toISOString().split("T")[0]
    )
    .reduce((sum, expense) => sum + expense.amount, 0);

  const handleAddExpense = (expenseData) => {
    console.log("Adding expense:", expenseData);
    setShowExpenseForm(false);
    setEditingExpense(null);
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setShowExpenseForm(true);
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("common.expenses")}
            </h1>
            <p className="text-gray-600">{t("finance.manageExpenses")}</p>
          </div>

          <button
            onClick={() => {
              setEditingExpense(null);
              setShowExpenseForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaPlus className="w-4 h-4" />
            <span>{t("finance.addExpense")}</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.totalExpenses")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-red-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.todaysExpenses")}
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">
                  {formatCurrency(todayExpenses)}
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-yellow-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.monthlyExpenses")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {formatCurrency(totalExpenses)}
                </p>
              </div>
              <FaChartLine className="w-8 h-8 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Expense Form */}
        {showExpenseForm && (
          <div className="bg-white rounded-lg shadow p-6">
            <ExpenseForm
              onSubmit={handleAddExpense}
              initialData={editingExpense || {}}
              onCancel={() => {
                setShowExpenseForm(false);
                setEditingExpense(null);
              }}
            />
          </div>
        )}

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="search"
                  placeholder={t("finance.searchExpenses")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaFilter className="h-5 w-5 text-gray-400" />
                </div>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">{t("common.all")}</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {t(`expenseCategories.${category}`) || category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.date")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.description")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.category")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.receiptNumber")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.amount")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {formatDate(expense.date)}
                    </td>
                    <td className="px-6 py-4">{expense.description}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono">
                      {expense.receiptNumber}
                    </td>
                    <td className="px-6 py-4 text-red-600 font-medium">
                      -{formatCurrency(expense.amount)}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleEditExpense(expense)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {t("common.edit")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Summary by Category */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t("finance.expensesByCategory")}
          </h2>
          <div className="space-y-4">
            {categories.map((category) => {
              const categoryExpenses = expenses.filter(
                (e) => e.category === category
              );
              const categoryTotal = categoryExpenses.reduce(
                (sum, expense) => sum + expense.amount,
                0
              );

              if (categoryTotal === 0) return null;

              const percentage = (categoryTotal / totalExpenses) * 100;

              return (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{category}</span>
                    <span>
                      {formatCurrency(categoryTotal)} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default ClerkExpenses;
