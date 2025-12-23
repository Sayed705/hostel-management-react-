import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import CollectFeqeModal from "../../components/finance/CollectFeeModal";
import FeeStatusBadge from "../../components/finance/FeeStatusBadge";
import { FaSearch, FaFilter, FaMoneyBillWave, FaPrint } from "react-icons/fa";
import { formatCurrency } from "../../utils/helpers";

const ClerkCollectFee = () => {
  const { t } = useTranslation();
  const [isCollectFeeModalOpen, setIsCollectFeeModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  // Mock data
  const students = [
    {
      id: 1,
      fullName: "Ahmad Khan",
      fatherName: "Mohammad Khan",
      roomNumber: "101",
      monthlyFee: 5000,
      feeStatus: "paid",
      outstandingBalance: 0,
      lastPayment: "2025-03-15",
    },
    {
      id: 2,
      fullName: "Ali Ahmad",
      fatherName: "Haji Ahmad",
      roomNumber: "102",
      monthlyFee: 3000,
      feeStatus: "unpaid",
      outstandingBalance: 3000,
      lastPayment: "2025-02-28",
    },
    {
      id: 3,
      fullName: "Mohammad Naser",
      fatherName: "Naser Khan",
      roomNumber: "201",
      monthlyFee: 2500,
      feeStatus: "partial",
      outstandingBalance: 1250,
      lastPayment: "2025-03-10",
    },
    {
      id: 4,
      fullName: "Hassan Ali",
      fatherName: "Ali Mohammad",
      roomNumber: "201",
      monthlyFee: 2500,
      feeStatus: "unpaid",
      outstandingBalance: 2500,
      lastPayment: "2025-02-20",
    },
    {
      id: 5,
      fullName: "Khalid Noor",
      fatherName: "Noor Ahmad",
      roomNumber: "301",
      monthlyFee: 2000,
      feeStatus: "paid",
      outstandingBalance: 0,
      lastPayment: "2025-03-14",
    },
  ];

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.roomNumber.includes(searchTerm);

    const matchesFilter = filter === "all" || student.feeStatus === filter;

    return matchesSearch && matchesFilter;
  });

  const totalOutstanding = filteredStudents.reduce(
    (sum, student) => sum + student.outstandingBalance,
    0
  );
  const totalPaid = filteredStudents.filter(
    (s) => s.feeStatus === "paid"
  ).length;
  const totalUnpaid = filteredStudents.filter(
    (s) => s.feeStatus === "unpaid"
  ).length;

  const handleCollectFee = (feeData) => {
    console.log("Collecting fee:", feeData);
    setIsCollectFeeModalOpen(false);
    setSelectedStudent(null);
    // In a real app, you would update the student's fee status here
  };

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("finance.feeCollection")}
            </h1>
            <p className="text-gray-600">
              {t("finance.collectFeeDescription")}
            </p>
          </div>

          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <FaPrint className="w-4 h-4" />
              <span>{t("finance.printReceipts")}</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.totalOutstanding")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  {formatCurrency(totalOutstanding)}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-red-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.studentsPaid")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {totalPaid}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("finance.studentsUnpaid")}
                </p>
                <p className="text-2xl font-bold text-yellow-600 mt-2">
                  {totalUnpaid}
                </p>
              </div>
              <FaMoneyBillWave className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
        </div>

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
                  placeholder={t("students.searchStudents")}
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
                  <option value="paid">{t("status.paid")}</option>
                  <option value="unpaid">{t("status.unpaid")}</option>
                  <option value="partial">{t("status.partial")}</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("students.fullName")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("rooms.room")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.monthlyFee")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.feeStatus")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.outstandingBalance")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("finance.lastPayment")}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    {t("common.actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{student.fullName}</div>
                        <div className="text-sm text-gray-500">
                          {student.fatherName}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">Room {student.roomNumber}</td>
                    <td className="px-6 py-4">
                      {formatCurrency(student.monthlyFee)}
                    </td>
                    <td className="px-6 py-4">
                      <FeeStatusBadge status={student.feeStatus} />
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-medium ${
                          student.outstandingBalance > 0
                            ? "text-red-600"
                            : "text-green-600"
                        }`}
                      >
                        {formatCurrency(student.outstandingBalance)}
                      </span>
                    </td>
                    <td className="px-6 py-4">{student.lastPayment}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedStudent(student);
                          setIsCollectFeeModalOpen(true);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        {t("finance.collectFee")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Collect Fee Modal */}
      <CollectFeqeModal
        isOpen={isCollectFeeModalOpen}
        onClose={() => {
          setIsCollectFeeModalOpen(false);
          setSelectedStudent(null);
        }}
        onSubmit={handleCollectFee}
        student={selectedStudent}
        outstandingBalance={selectedStudent?.outstandingBalance || 0}
      />
    </PageWrapper>
  );
};

export default ClerkCollectFee;
