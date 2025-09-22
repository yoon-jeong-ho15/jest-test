export interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  description: string
  date: string
  createdAt: string
  updatedAt: string
}

export interface TransactionFormData {
  type: 'income' | 'expense'
  amount: number
  category: string
  description: string
  date: string
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface TransactionSummary {
  totalIncome: number
  totalExpense: number
  balance: number
  thisMonth: {
    income: number
    expense: number
    balance: number
  }
}

export const INCOME_CATEGORIES = [
  '급여',
  '부수입',
  '투자수익',
  '용돈',
  '기타수입'
] as const

export const EXPENSE_CATEGORIES = [
  '식비',
  '교통비',
  '생활용품',
  '의료비',
  '문화생활',
  '의류',
  '통신비',
  '주거비',
  '교육비',
  '기타지출'
] as const

export type IncomeCategory = typeof INCOME_CATEGORIES[number]
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number]