import { Transaction, TransactionFormData, ApiResponse, TransactionSummary } from '@/types'
import { fakeTransactions } from '@/data/transactions'

let transactions: Transaction[] = [...fakeTransactions]

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const shouldFail = (failureRate: number = 0.1): boolean => {
  return Math.random() < failureRate
}

const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9)
}

export const transactionApi = {
  async getAll(): Promise<ApiResponse<Transaction[]>> {
    await delay(800 + Math.random() * 1000)

    if (shouldFail(0.05)) {
      throw new Error('서버 연결에 실패했습니다.')
    }

    return {
      data: [...transactions].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
      success: true,
      message: '거래 내역을 성공적으로 불러왔습니다.'
    }
  },

  async getById(id: string): Promise<ApiResponse<Transaction | null>> {
    await delay(300 + Math.random() * 500)

    if (shouldFail(0.05)) {
      throw new Error('거래 내역을 찾을 수 없습니다.')
    }

    const transaction = transactions.find(t => t.id === id)

    return {
      data: transaction || null,
      success: !!transaction,
      message: transaction ? '거래 내역을 찾았습니다.' : '거래 내역이 존재하지 않습니다.'
    }
  },

  async create(data: TransactionFormData): Promise<ApiResponse<Transaction>> {
    await delay(1000 + Math.random() * 1500)

    if (shouldFail(0.15)) {
      throw new Error('거래 내역 저장에 실패했습니다. 다시 시도해주세요.')
    }

    const now = new Date().toISOString()
    const newTransaction: Transaction = {
      id: generateId(),
      ...data,
      createdAt: now,
      updatedAt: now
    }

    transactions.push(newTransaction)

    return {
      data: newTransaction,
      success: true,
      message: '거래 내역이 성공적으로 추가되었습니다.'
    }
  },

  async update(id: string, data: Partial<TransactionFormData>): Promise<ApiResponse<Transaction>> {
    await delay(800 + Math.random() * 1200)

    if (shouldFail(0.12)) {
      throw new Error('거래 내역 수정에 실패했습니다.')
    }

    const index = transactions.findIndex(t => t.id === id)

    if (index === -1) {
      throw new Error('수정할 거래 내역을 찾을 수 없습니다.')
    }

    const updatedTransaction: Transaction = {
      ...transactions[index],
      ...data,
      updatedAt: new Date().toISOString()
    }

    transactions[index] = updatedTransaction

    return {
      data: updatedTransaction,
      success: true,
      message: '거래 내역이 성공적으로 수정되었습니다.'
    }
  },

  async delete(id: string): Promise<ApiResponse<boolean>> {
    await delay(600 + Math.random() * 800)

    if (shouldFail(0.08)) {
      throw new Error('거래 내역 삭제에 실패했습니다.')
    }

    const index = transactions.findIndex(t => t.id === id)

    if (index === -1) {
      throw new Error('삭제할 거래 내역을 찾을 수 없습니다.')
    }

    transactions.splice(index, 1)

    return {
      data: true,
      success: true,
      message: '거래 내역이 성공적으로 삭제되었습니다.'
    }
  },

  async getSummary(): Promise<ApiResponse<TransactionSummary>> {
    await delay(500 + Math.random() * 700)

    if (shouldFail(0.03)) {
      throw new Error('요약 정보를 불러오는데 실패했습니다.')
    }

    const currentDate = new Date()
    const currentMonth = currentDate.getMonth()
    const currentYear = currentDate.getFullYear()

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    const thisMonthTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date)
      return transactionDate.getMonth() === currentMonth &&
             transactionDate.getFullYear() === currentYear
    })

    const thisMonthIncome = thisMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const thisMonthExpense = thisMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    const summary: TransactionSummary = {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      thisMonth: {
        income: thisMonthIncome,
        expense: thisMonthExpense,
        balance: thisMonthIncome - thisMonthExpense
      }
    }

    return {
      data: summary,
      success: true,
      message: '요약 정보를 성공적으로 불러왔습니다.'
    }
  }
}