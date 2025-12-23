import { create } from 'zustand'
import { format, startOfMonth, endOfMonth, subDays } from 'date-fns'
export const useFinanceStore = create((set, get) => ({
    fees: [],
    expenses: [],
    income: [],
    selectedFee: null,
    selectedExpense: null,
    isLoading: false,
    error: null,

    // Fees Actions
    setFees: (fees) => set({ fees }),

    addFee: (fee) => set((state) => ({
        fees: [...state.fees, {
            ...fee,
            id: Date.now(),
            createdAt: new Date().toISOString(),
            receiptNumber: `REC-${Date.now()}`
        }]
    })),

    updateFeeStatus: (studentId, status, amount) => set((state) => ({
        fees: state.fees.map(fee =>
            fee.studentId === studentId ? { ...fee, status, amount, paidAt: new Date().toISOString() } : fee
        )
    })),

    // Expenses Actions
    setExpenses: (expenses) => set({ expenses }),

    addExpense: (expense) => set((state) => ({
        expenses: [...state.expenses, {
            ...expense,
            id: Date.now(),
            date: new Date().toISOString()
        }]
    })),

    updateExpense: (id, updatedData) => set((state) => ({
        expenses: state.expenses.map(expense =>
            expense.id === id ? { ...expense, ...updatedData } : expense
        )
    })),

    deleteExpense: (id) => set((state) => ({
        expenses: state.expenses.filter(expense => expense.id !== id)
    })),

    // Income Actions
    setIncome: (income) => set({ income }),

    addIncome: (incomeItem) => set((state) => ({
        income: [...state.income, {
            ...incomeItem,
            id: Date.now(),
            date: new Date().toISOString()
        }]
    })),

    // Statistics and Calculations
    getDailyReport: (date = new Date()) => {
        const expenses = get().expenses
        const targetDate = format(date, 'yyyy-MM-dd')

        const dailyExpenses = expenses.filter(expense =>
            format(new Date(expense.date), 'yyyy-MM-dd') === targetDate
        )

        const total = dailyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

        return {
            date: targetDate,
            expenses: dailyExpenses,
            total,
            count: dailyExpenses.length
        }
    },

    getWeeklyReport: () => {
        const expenses = get().expenses
        const oneWeekAgo = subDays(new Date(), 7)

        const weeklyExpenses = expenses.filter(expense =>
            new Date(expense.date) >= oneWeekAgo
        )

        const total = weeklyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

        return {
            period: 'Last 7 Days',
            expenses: weeklyExpenses,
            total,
            average: total / 7,
            count: weeklyExpenses.length
        }
    },

    getMonthlyReport: (date = new Date()) => {
        const expenses = get().expenses
        const start = startOfMonth(date)
        const end = endOfMonth(date)

        const monthlyExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date)
            return expenseDate >= start && expenseDate <= end
        })

        const total = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

        return {
            month: format(date, 'MMMM yyyy'),
            expenses: monthlyExpenses,
            total,
            average: total / 30,
            count: monthlyExpenses.length,
            byCategory: monthlyExpenses.reduce((acc, expense) => {
                acc[expense.category] = (acc[expense.category] || 0) + expense.amount
                return acc
            }, {})
        }
    },

    getFinancialSummary: () => {
        const fees = get().fees
        const expenses = get().expenses
        const income = get().income

        const totalIncome = fees.reduce((sum, fee) => sum + (fee.amount || 0), 0) +
            income.reduce((sum, item) => sum + item.amount, 0)

        const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)

        return {
            totalIncome,
            totalExpenses,
            netBalance: totalIncome - totalExpenses,
            pendingFees: fees.filter(fee => fee.status !== 'paid').length,
            totalFeesCollected: fees.filter(fee => fee.status === 'paid').length
        }
    },

    setLoading: (loading) => set({ isLoading: loading }),
    setError: (error) => set({ error }),
    setSelectedFee: (fee) => set({ selectedFee: fee }),
    setSelectedExpense: (expense) => set({ selectedExpense: expense })
}))