'use client'

import { useState, useEffect } from 'react'
import { Transaction, TransactionSummary } from '@/types'
import { transactionApi } from '@/lib/api'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'
import Summary from './Summary'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [summary, setSummary] = useState<TransactionSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      const [transactionsResult, summaryResult] = await Promise.all([
        transactionApi.getAll(),
        transactionApi.getSummary()
      ])

      setTransactions(transactionsResult.data)
      setSummary(summaryResult.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '데이터를 불러오는데 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleTransactionCreated = (newTransaction: Transaction) => {
    setTransactions(prev => [newTransaction, ...prev])
    loadData()
    setIsFormOpen(false)
  }

  const handleTransactionUpdated = (updatedTransaction: Transaction) => {
    setTransactions(prev =>
      prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    )
    loadData()
    setEditingTransaction(null)
  }

  const handleTransactionDeleted = (deletedId: string) => {
    setTransactions(prev => prev.filter(t => t.id !== deletedId))
    loadData()
  }

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingTransaction(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">💰 가계부</h1>
          <p className="text-gray-600">수입과 지출을 관리하고 가계 현황을 확인하세요</p>
        </header>

        {error && (
          <ErrorMessage
            message={error}
            onRetry={loadData}
            className="mb-6"
          />
        )}

        {summary && <Summary summary={summary} className="mb-8" />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">거래 내역</h2>
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
              >
                <span>+</span>
                <span>거래 추가</span>
              </button>
            </div>

            <TransactionList
              transactions={transactions}
              onEdit={handleEdit}
              onDelete={handleTransactionDeleted}
            />
          </div>

          {isFormOpen && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">
                    {editingTransaction ? '거래 수정' : '새 거래 추가'}
                  </h3>
                  <button
                    onClick={handleCloseForm}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                </div>

                <TransactionForm
                  transaction={editingTransaction}
                  onSuccess={editingTransaction ? handleTransactionUpdated : handleTransactionCreated}
                  onCancel={handleCloseForm}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}