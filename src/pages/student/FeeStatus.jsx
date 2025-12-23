import React from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import FeeStatusBadge from "../../components/finance/FeeStatusBadge";
import {
  FaMoneyBillWave,
  FaCalendarAlt,
  FaReceipt,
  FaHistory,
  FaPrint,
  FaDownload,
} from "react-icons/fa";
import { formatCurrency, formatDate } from "../../utils/helpers";

const StudentFeeStatus = () => {
  const { t } = useTranslation();

  // Mock fee data
  const feeData = {
    monthlyFee: 5000,
    currentStatus: "paid",
    nextPaymentDate: "2025-04-01",
    outstandingBalance: 0,
    lastPaymentDate: "2025-03-15",
    lastPaymentAmount: 5000,
    totalPaidThisYear: 15000,
  };

  const paymentHistory = [
    {
      id: 1,
      date: "2025-03-15",
      amount: 5000,
      method: "Cash",
      receiptNumber: "REC-20250315-001",
      status: "paid",
    },
    {
      id: 2,
      date: "2025-02-15",
      amount: 5000,
      method: "Bank Transfer",
      receiptNumber: "REC-20250215-001",
      status: "paid",
    },
    {
      id: 3,
      date: "2025-01-15",
      amount: 5000,
      method: "Cash",
      receiptNumber: "REC-20250115-001",
      status: "paid",
    },
    {
      id: 4,
      date: "2023-12-15",
      amount: 5000,
      method: "Online Payment",
      receiptNumber: "REC-20231215-001",
      status: "paid",
    },
    {
      id: 5,
      date: "2023-11-15",
      amount: 5000,
      method: "Cash",
      receiptNumber: "REC-20231115-001",
      status: "paid",
    },
  ];

  const upcomingPayments = [
    { date: "2025-04-01", amount: 5000, description: t("finance.monthlyFee") },
    { date: "2025-05-01", amount: 5000, description: t("finance.monthlyFee") },
    { date: "2025-06-01", amount: 5000, description: t("finance.monthlyFee") },
  ];

  const handlePrintReceipt = (receiptNumber) => {
    console.log("Printing receipt:", receiptNumber);
  };

  const handleDownloadReceipt = (receiptNumber) => {
    console.log("Downloading receipt:", receiptNumber);
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("finance.feeStatus")}
            </h1>
            <p className="text-gray-600">
              {t("finance.viewFeeStatusAndHistory")}
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FaPrint className="w-4 h-4" />
              <span>{t("finance.printStatement")}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FaDownload className="w-4 h-4" />
              <span>{t("finance.downloadHistory")}</span>
            </button>
          </div>
        </div>

        {/* Current Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {t("finance.currentFeeStatus")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full">
                  <FaMoneyBillWave className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {t("finance.monthlyFee")}
                  </p>
                  <p className="text-xl font-bold text-blue-600 mt-1">
                    {formatCurrency(feeData.monthlyFee)}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full">
                  <FaCalendarAlt className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {t("finance.currentStatus")}
                  </p>
                  <div className="mt-1">
                    <FeeStatusBadge status={feeData.currentStatus} />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full">
                  <FaCalendarAlt className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {t("finance.nextPayment")}
                  </p>
                  <p className="text-xl font-bold text-yellow-600 mt-1">
                    {formatDate(feeData.nextPaymentDate)}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full">
                  <FaMoneyBillWave className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {t("finance.totalPaidThisYear")}
                  </p>
                  <p className="text-xl font-bold text-purple-600 mt-1">
                    {formatCurrency(feeData.totalPaidThisYear)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FaHistory className="w-5 h-5" />
              {t("finance.paymentHistory")}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.date")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.amount")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.paymentMethod")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.receiptNumber")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.status")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paymentHistory.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {formatDate(payment.date)}
                    </td>
                    <td className="px-6 py-4 font-medium text-green-600">
                      +{formatCurrency(payment.amount)}
                    </td>
                    <td className="px-6 py-4">{payment.method}</td>
                    <td className="px-6 py-4 font-mono">
                      {payment.receiptNumber}
                    </td>
                    <td className="px-6 py-4">
                      <FeeStatusBadge status={payment.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handlePrintReceipt(payment.receiptNumber)
                          }
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title={t("finance.printReceipt")}
                        >
                          <FaPrint className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleDownloadReceipt(payment.receiptNumber)
                          }
                          className="p-1 text-green-600 hover:bg-green-50 rounded"
                          title={t("finance.downloadReceipt")}
                        >
                          <FaDownload className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Payments */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FaCalendarAlt className="w-5 h-5" />
            {t("finance.upcomingPayments")}
          </h2>
          <div className="space-y-4">
            {upcomingPayments.map((payment, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaMoneyBillWave className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {payment.description}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {t("finance.dueDate")}: {formatDate(payment.date)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-blue-600">
                    {formatCurrency(payment.amount)}
                  </p>
                  <p className="text-sm text-gray-600">
                    {t("finance.daysLeft")}:{" "}
                    {Math.ceil(
                      (new Date(payment.date) - new Date()) /
                        (1000 * 60 * 60 * 24)
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.outstandingBalance")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  {formatCurrency(feeData.outstandingBalance)}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-red-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.lastPayment")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {formatCurrency(feeData.lastPaymentAmount)}
                </p>
              </div>
              <FaReceipt className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {formatDate(feeData.lastPaymentDate)}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.totalPayments")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {paymentHistory.length}
                </p>
              </div>
              <FaHistory className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {t("finance.sinceJoining")}
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default StudentFeeStatus;
