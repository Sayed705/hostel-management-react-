import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../store/authStore";
import {
  FaHome,
  FaUsers,
  FaBed,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaUserCircle,
  FaChartBar,
  FaFileInvoiceDollar,
} from "react-icons/fa";
import LanguageSelector from "../common/LanguageSelector";

const Sidebar = () => {
  const { t } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const adminMenu = [
    { path: "/admin", icon: FaHome, label: t("common.dashboard") },
    { path: "/admin/students", icon: FaUsers, label: t("common.students") },
    { path: "/admin/rooms", icon: FaBed, label: t("common.rooms") },
    {
      path: "/admin/finance",
      icon: FaMoneyBillWave,
      label: t("common.finance"),
    },
    { path: "/admin/reports", icon: FaChartBar, label: t("common.reports") },
    { path: "/admin/food", icon: FaCalendarAlt, label: t("common.food") },
    {
      path: "/admin/notifications",
      icon: FaBell,
      label: t("common.notifications"),
    },
    { path: "/admin/settings", icon: FaCog, label: t("common.settings") },
  ];

  const clerkMenu = [
    { path: "/clerk", icon: FaHome, label: t("common.dashboard") },
    {
      path: "/clerk/collect-fee",
      icon: FaFileInvoiceDollar,
      label: t("finance.feeCollection"),
    },
    {
      path: "/clerk/expenses",
      icon: FaMoneyBillWave,
      label: t("common.expenses"),
    },
    { path: "/clerk/food", icon: FaCalendarAlt, label: t("common.food") },
  ];

  const studentMenu = [
    { path: "/student", icon: FaHome, label: t("common.dashboard") },
    {
      path: "/student/profile",
      icon: FaUserCircle,
      label: t("common.profile"),
    },
    {
      path: "/student/fee-status",
      icon: FaMoneyBillWave,
      label: t("finance.feeStatus"),
    },
    {
      path: "/student/food-schedule",
      icon: FaCalendarAlt,
      label: t("common.food"),
    },
  ];

  const menuItems =
    user?.role === "admin"
      ? adminMenu
      : user?.role === "clerk"
      ? clerkMenu
      : studentMenu;

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-blue-400">🏨</span>
          <span>Hostel Management</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {t("common.welcome")}, {user?.name}
        </p>
        <p className="text-xs text-gray-500 mt-1 capitalize">{user?.role}</p>
      </div>

      {/* Language Selector */}
      <div className="p-4 border-b border-gray-800">
        <LanguageSelector />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <FaUserCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="font-medium">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-900 hover:text-red-300 rounded-lg transition-colors"
        >
          <FaSignOutAlt className="w-5 h-5" />
          <span>{t("common.logout")}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
