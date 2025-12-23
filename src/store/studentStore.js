import { create } from 'zustand'

export const useStudentStore = create((set, get) => ({
  students: [],
  selectedStudent: null,
  isLoading: false,
  error: null,
  
  // Actions
  setStudents: (students) => set({ students }),
  
  addStudent: (student) => set((state) => ({
    students: [...state.students, { ...student, id: Date.now() }]
  })),
  
  updateStudent: (id, updatedData) => set((state) => ({
    students: state.students.map(student => 
      student.id === id ? { ...student, ...updatedData } : student
    )
  })),
  
  deleteStudent: (id) => set((state) => ({
    students: state.students.filter(student => student.id !== id)
  })),
  
  setSelectedStudent: (student) => set({ selectedStudent: student }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  // Getters
  getStudentById: (id) => get().students.find(student => student.id === id),
  
  getStudentsByRoom: (roomNumber) => 
    get().students.filter(student => student.roomNumber === roomNumber),
  
  getActiveStudents: () => 
    get().students.filter(student => student.status === 'active'),
  
  getStudentsWithPendingFees: () =>
    get().students.filter(student => student.feeStatus !== 'paid'),
  
  // Statistics
  getStatistics: () => {
    const students = get().students
    return {
      total: students.length,
      active: students.filter(s => s.status === 'active').length,
      pendingFees: students.filter(s => s.feeStatus !== 'paid').length,
      byProvince: students.reduce((acc, student) => {
        acc[student.province] = (acc[student.province] || 0) + 1
        return acc
      }, {})
    }
  }
}))