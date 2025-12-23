import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/layout/PageWrapper";
import StudentTable from "../../components/students/StudentTable";
import AddStudentModal from "../../components/students/AddStudentModal";
import DeleteStudentModal from "../../components/students/DeleteStudentModal";
import StudentProfile from "../../components/students/StudentProfile";
import { useStudentStore } from "../../store/studentStore";
import { useNotificationStore } from "../../store/notificationStore";
import { FaPlus, FaSearch, FaFilter } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";

const AdminStudents = () => {
  const { t } = useTranslation();
  const { students, addStudent, updateStudent, deleteStudent, setStudents } =
    useStudentStore();
  const { notifyNewStudent, notifyStudentDeleted } = useNotificationStore();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'profile'
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortField, setSortField] = useState("id");
  const [sortDirection, setSortDirection] = useState("asc");

  // Load mock data on component mount
  useEffect(() => {
    const mockStudents = [
      {
        id: 1,
        fullName: "Ahmad Khan",
        fatherName: "Mohammad Khan",
        province: "Kabul",
        district: "District 1",
        area: "Central",
        village: "Karte Parwan",
        nationalId: "1234567890",
        studentMobile: "0700123456",
        parentMobile: "0700987654",
        fatherNationalId: "0987654321",
        roomNumber: "101",
        roomType: "Single AC",
        monthlyFee: 5000,
        feeStatus: "paid",
        joinDate: "2025-01-15",
        status: "active",
      },
      {
        id: 2,
        fullName: "Ali Ahmad",
        fatherName: "Haji Ahmad",
        province: "Herat",
        district: "District 2",
        area: "West",
        village: "Herat City",
        nationalId: "2345678901",
        studentMobile: "0700112233",
        parentMobile: "0700223344",
        roomNumber: "102",
        roomType: "Double Non-AC",
        monthlyFee: 3000,
        feeStatus: "unpaid",
        joinDate: "2025-02-01",
        status: "active",
      },
      {
        id: 3,
        fullName: "Mohammad Naser",
        fatherName: "Naser Khan",
        province: "Nangarhar",
        district: "Jalalabad",
        area: "East",
        village: "Jalalabad City",
        nationalId: "3456789012",
        studentMobile: "0700334455",
        parentMobile: "0700445566",
        roomNumber: "201",
        roomType: "Triple Room",
        monthlyFee: 2500,
        feeStatus: "partial",
        joinDate: "2025-01-20",
        status: "active",
      },
    ];

    setStudents(mockStudents);
  }, []);

  const handleAddStudent = (studentData) => {
    addStudent(studentData);
    notifyNewStudent(studentData);
    setIsAddModalOpen(false);
  };

  const handleDeleteStudent = (studentId) => {
    const student = students.find((s) => s.id === studentId);
    if (student) {
      deleteStudent(studentId);
      notifyStudentDeleted(student);
    }
    setIsDeleteModalOpen(false);
    setSelectedStudent(null);
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setViewMode("profile");
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setViewMode("profile");
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.nationalId.includes(searchTerm) ||
      student.roomNumber.includes(searchTerm);

    const matchesFilter =
      filter === "all" ||
      (filter === "paid" && student.feeStatus === "paid") ||
      (filter === "unpaid" && student.feeStatus === "unpaid") ||
      (filter === "partial" && student.feeStatus === "partial");

    return matchesSearch && matchesFilter;
  });

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (sortField === "fullName" || sortField === "fatherName") {
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortDirection === "asc"
      ? aValue < bValue
        ? -1
        : 1
      : aValue > bValue
      ? -1
      : 1;
  });

  return (
    <PageWrapper>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {t("common.students")}
            </h1>
            <p className="text-gray-600">
              {t("students.totalStudents")}: {students.length} |{" "}
              {t("students.activeStudents")}:{" "}
              {students.filter((s) => s.status === "active").length}
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <FaPlus className="w-4 h-4" />
            <span>{t("students.addStudent")}</span>
          </button>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

            <div>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("table")}
                  className={`flex-1 px-4 py-2 rounded-lg ${
                    viewMode === "table"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {t("common.table")}
                </button>
                <button
                  onClick={() => setViewMode("profile")}
                  className={`flex-1 px-4 py-2 rounded-lg ${
                    viewMode === "profile"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {t("common.profile")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === "table" ? (
          <StudentTable
            students={sortedStudents}
            onEdit={handleEditStudent}
            onDelete={(id) => {
              const student = students.find((s) => s.id === id);
              setSelectedStudent(student);
              setIsDeleteModalOpen(true);
            }}
            onView={handleViewStudent}
            onSort={handleSort}
            sortField={sortField}
            sortDirection={sortDirection}
          />
        ) : (
          <StudentProfile student={selectedStudent} />
        )}

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("students.totalStudents")}
                </p>
                <p className="text-2xl font-bold text-blue-600 mt-2">
                  {students.length}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FaUsers className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("students.activeStudents")}
                </p>
                <p className="text-2xl font-bold text-green-600 mt-2">
                  {students.filter((s) => s.status === "active").length}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <FaUsers className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {t("students.pendingFees")}
                </p>
                <p className="text-2xl font-bold text-red-600 mt-2">
                  {students.filter((s) => s.feeStatus !== "paid").length}
                </p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <FaMoneyBillWave className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddStudent}
        rooms={[
          {
            number: "101",
            type: "Single AC",
            availableBeds: 1,
            monthlyFee: 5000,
          },
          {
            number: "102",
            type: "Double Non-AC",
            availableBeds: 2,
            monthlyFee: 3000,
          },
          {
            number: "201",
            type: "Triple Room",
            availableBeds: 1,
            monthlyFee: 2500,
          },
        ]}
      />

      <DeleteStudentModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedStudent(null);
        }}
        student={selectedStudent}
        onConfirm={handleDeleteStudent}
      />
    </PageWrapper>
  );
};

export default AdminStudents;
