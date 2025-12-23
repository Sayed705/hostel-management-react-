import { ROLES } from './constants'

export const hasPermission = (userRole, permission) => {
  const permissions = {
    [ROLES.ADMIN]: [
      'view_dashboard',
      'manage_students',
      'manage_rooms',
      'manage_finance',
      'manage_food',
      'manage_notifications',
      'view_reports',
      'delete_students',
      'add_students',
      'edit_students',
      'assign_rooms',
      'collect_fees',
      'add_expenses',
      'edit_expenses',
      'delete_expenses',
      'view_financial_reports',
      'manage_system_settings',
      'manage_users'
    ],
    [ROLES.CLERK]: [
      'view_dashboard',
      'view_students',
      'view_rooms',
      'collect_fees',
      'add_expenses',
      'edit_expenses',
      'manage_food',
      'view_reports',
      'view_notifications'
    ],
    [ROLES.STUDENT]: [
      'view_dashboard',
      'view_profile',
      'view_fees',
      'view_food_schedule',
      'submit_complaints',
      'view_notifications'
    ]
  }

  return permissions[userRole]?.includes(permission) || false
}

export const canAccessRoute = (userRole, route) => {
  const routePermissions = {
    '/admin': [ROLES.ADMIN],
    '/admin/students': [ROLES.ADMIN],
    '/admin/rooms': [ROLES.ADMIN],
    '/admin/finance': [ROLES.ADMIN],
    '/admin/food': [ROLES.ADMIN],
    '/admin/reports': [ROLES.ADMIN],
    '/clerk': [ROLES.CLERK],
    '/clerk/collect-fee': [ROLES.CLERK],
    '/clerk/expenses': [ROLES.CLERK],
    '/clerk/food': [ROLES.CLERK],
    '/student': [ROLES.STUDENT],
    '/student/profile': [ROLES.STUDENT],
    '/student/fee-status': [ROLES.STUDENT],
    '/student/food-schedule': [ROLES.STUDENT]
  }

  return routePermissions[route]?.includes(userRole) || false
}

export const getDefaultRoute = (userRole) => {
  const defaultRoutes = {
    [ROLES.ADMIN]: '/admin',
    [ROLES.CLERK]: '/clerk',
    [ROLES.STUDENT]: '/student'
  }
  return defaultRoutes[userRole] || '/login'
}