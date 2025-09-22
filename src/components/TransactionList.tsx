'use client'

import { useState } from 'react'
import { Transaction } from '@/types'
import TransactionItem from './TransactionItem'

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (transaction: Transaction) => void
  onDelete: (id: string) => void
}

export default function TransactionList({ transactions, onEdit, onDelete }: TransactionListProps) {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('')
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const categories = Array.from(
    new Set(transactions.map(t => t.category))
  ).sort()

  const filteredTransactions = transactions
    .filter(transaction => {
      if (filter !== 'all' && transaction.type !== filter) return false
      if (categoryFilter && transaction.category !== categoryFilter) return false
      return true
    })
    .sort((a, b) => {
      let compareValue = 0

      if (sortBy === 'date') {
        compareValue = new Date(a.date).getTime() - new Date(b.date).getTime()
      } else {
        compareValue = a.amount - b.amount
      }

      return sortOrder === 'asc' ? compareValue : -compareValue
    })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount)
  }

  const getSummary = () => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const expense = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    return { income, expense, balance: income - expense }
  }

  const summary = getSummary()

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filter === 'all'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                전체 ({transactions.length})
              </button>
              <button
                onClick={() => setFilter('income')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filter === 'income'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                수입 ({transactions.filter(t => t.type === 'income').length})
              </button>
              <button
                onClick={() => setFilter('expense')}
                className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                  filter === 'expense'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                지출 ({transactions.filter(t => t.type === 'expense').length})
              </button>
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
            >
              <option value="">모든 카테고리</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm"
              >
                <option value="date">날짜순</option>
                <option value="amount">금액순</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>

          {filteredTransactions.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-gray-600">수입</div>
                  <div className="text-green-600 font-semibold">
                    {formatCurrency(summary.income)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-600">지출</div>
                  <div className="text-red-600 font-semibold">
                    {formatCurrency(summary.expense)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gray-600">잔액</div>
                  <div className={`font-semibold ${
                    summary.balance >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatCurrency(summary.balance)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {filteredTransactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <div className="text-4xl mb-2">📝</div>
            <p>조건에 맞는 거래 내역이 없습니다.</p>
          </div>
        ) : (
          filteredTransactions.map(transaction => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  )
}