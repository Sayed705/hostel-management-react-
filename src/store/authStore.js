import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      role: null,
      language: 'en',

      login: (userData, token) => set({
        user: userData,
        token,
        isAuthenticated: true,
        role: userData.role
      }),

      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false,
        role: null
      }),

      updateUser: (userData) => set((state) => ({
        user: { ...state.user, ...userData }
      })),

      setLanguage: (lang) => set({ language: lang }),

      getPermissions: () => {
        const { role } = get()
        const permissions = {
          admin: [
            'manage_students',
            'manage_rooms',
            'manage_finance',
            'manage_food',
            'manage_notifications',
            'view_reports',
            'delete_students'
          ],
          clerk: [
            'view_students',
            'collect_fees',
            'add_expenses',
            'manage_food',
            'view_reports'
          ],
          student: [
            'view_profile',
            'view_fees',
            'view_food_schedule',
            'submit_complaints'
          ]
        }
        return permissions[role] || []
      }
    }),
    {
      name: 'auth-storage'
    }
  )
)