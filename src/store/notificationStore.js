import { create } from 'zustand'

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  
  addNotification: (notification) => set((state) => {
    const newNotification = {
      ...notification,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false
    }
    
    return {
      notifications: [newNotification, ...state.notifications],
      unreadCount: state.unreadCount + 1
    }
  }),
  
  markAsRead: (id) => set((state) => {
    const updatedNotifications = state.notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    )
    
    return {
      notifications: updatedNotifications,
      unreadCount: Math.max(0, state.unreadCount - 1)
    }
  }),
  
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(notif => ({ ...notif, read: true })),
    unreadCount: 0
  })),
  
  deleteNotification: (id) => set((state) => {
    const notification = state.notifications.find(n => n.id === id)
    return {
      notifications: state.notifications.filter(n => n.id !== id),
      unreadCount: notification && !notification.read ? state.unreadCount - 1 : state.unreadCount
    }
  }),
  
  clearAll: () => set({ notifications: [], unreadCount: 0 }),
  
  // Notification templates
  notifyNewStudent: (student) => {
    get().addNotification({
      type: 'student_added',
      title: 'New Student Added',
      message: `${student.fullName} has been added to the hostel.`,
      priority: 'normal',
      userId: student.id
    })
  },
  
  notifyStudentDeleted: (student) => {
    get().addNotification({
      type: 'student_deleted',
      title: 'Student Removed',
      message: `${student.fullName} has been removed from the hostel.`,
      priority: 'important',
      userId: student.id
    })
  },
  
  notifyFeeStatusChanged: (student, oldStatus, newStatus) => {
    get().addNotification({
      type: 'fee_status_changed',
      title: 'Fee Status Updated',
      message: `${student.fullName}'s fee status changed from ${oldStatus} to ${newStatus}.`,
      priority: 'normal',
      userId: student.id
    })
  },
  
  notifyPaymentReminder: (student, daysLeft) => {
    get().addNotification({
      type: 'payment_reminder',
      title: 'Payment Reminder',
      message: `${student.fullName} has ${daysLeft} days left to pay the fee.`,
      priority: 'urgent',
      userId: student.id
    })
  },
  
  notifyRoomFull: (room) => {
    get().addNotification({
      type: 'room_full',
      title: 'Room is Full',
      message: `Room ${room.number} has reached its maximum capacity.`,
      priority: 'important',
      roomId: room.id
    })
  },
  
  notifyComplaint: (student, complaint) => {
    get().addNotification({
      type: 'complaint_submitted',
      title: 'Complaint Submitted',
      message: `${student.fullName} submitted a complaint: ${complaint.substring(0, 50)}...`,
      priority: 'urgent',
      userId: student.id
    })
  },
  
  // Get notifications by type
  getNotificationsByType: (type) => 
    get().notifications.filter(notif => notif.type === type),
  
  getUnreadNotifications: () => 
    get().notifications.filter(notif => !notif.read),
  
  getRecentNotifications: (limit = 10) => 
    get().notifications.slice(0, limit)
}))