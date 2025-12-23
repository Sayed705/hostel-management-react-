import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'

// Auth Pages
import Login from '../pages/auth/Login'

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard'
import AdminStudents from '../pages/admin/Students'
import AdminRooms from '../pages/admin/Rooms'
import AdminFinance from '../pages/admin/Finance'
import AdminReports from '../pages/admin/Reports'

// Clerk Pages
import ClerkDashboard from '../pages/clerk/Dashboard'
import ClerkCollectFee from '../pages/clerk/CollectFee'
import ClerkExpenses from '../pages/clerk/Expenses'
import ClerkFood from '../pages/clerk/Food'

// Student Pages
import StudentDashboard from '../pages/student/Dashboard'
import StudentProfile from '../pages/student/Profile'
import StudentFeeStatus from '../pages/student/FeeStatus'
import StudentFoodSchedule from '../pages/student/FoodSchedule'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/students" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminStudents />
        </ProtectedRoute>
      } />
      <Route path="/admin/rooms" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminRooms />
        </ProtectedRoute>
      } />
      <Route path="/admin/finance" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminFinance />
        </ProtectedRoute>
      } />
      <Route path="/admin/reports" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminReports />
        </ProtectedRoute>
      } />
       <Route path="/admin/food" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <ClerkFood />
        </ProtectedRoute>
      } />
      
      {/* Clerk Routes */}
      <Route path="/clerk" element={
        <ProtectedRoute allowedRoles={['clerk']}>
          <ClerkDashboard />
        </ProtectedRoute>
      } />
      <Route path="/clerk/collect-fee" element={
        <ProtectedRoute allowedRoles={['clerk']}>
          <ClerkCollectFee />
        </ProtectedRoute>
      } />
      <Route path="/clerk/expenses" element={
        <ProtectedRoute allowedRoles={['clerk']}>
          <ClerkExpenses />
        </ProtectedRoute>
      } />
      <Route path="/clerk/food" element={
        <ProtectedRoute allowedRoles={['clerk']}>
          <ClerkFood />
        </ProtectedRoute>
      } />
      
      {/* Student Routes */}
      <Route path="/student" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentDashboard />
        </ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentProfile />
        </ProtectedRoute>
      } />
      <Route path="/student/fee-status" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentFeeStatus />
        </ProtectedRoute>
      } />
      <Route path="/student/food-schedule" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentFoodSchedule />
        </ProtectedRoute>
      } />
      
      {/* Default Routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default AppRoutes