'use client'

import { useState } from 'react'
import { Transaction } from '@/types'
import { transactionApi } from '@/lib/api'
import LoadingSpinner from './LoadingSpinner'

interface TransactionItemProps {
  transaction: Transaction
  onEdit: (transaction: Transaction) => void
  onDelete: (id: string) => void
}

export default function TransactionItem({ transaction, onEdit, onDelete }: TransactionItemProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date)
  }

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await transactionApi.delete(transaction.id)
      onDelete(transaction.id)
    } catch (error) {
      console.error('삭제 실패:', error)
      alert('삭제에 실패했습니다. 다시 시도해주세요.')
    } finally {
      setIsDeleting(false)
      setShowConfirm(false)
    }
  }

  const getTypeIcon = () => {
    return transaction.type === 'income' ? '💰' : '💸'
  }

  const getAmountColor = () => {
    return transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-2xl">{getTypeIcon()}</div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-gray-900 truncate">
                {transaction.description}
              </h3>
              <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                {transaction.category}
              </span>
            </div>
            <p className="text-sm text-gray-500">
              {formatDate(transaction.date)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`font-semibold text-lg ${getAmountColor()}`}>
            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
          </div>

          <div className="flex gap-1">
            <button
              onClick={() => onEdit(transaction)}
              className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
              title="수정"
            >
              ✏️
            </button>

            {showConfirm ? (
              <div className="flex gap-1">
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="p-2 text-red-600 hover:text-red-700 transition-colors flex items-center"
                  title="확인"
                >
                  {isDeleting ? <LoadingSpinner size="sm" /> : '✓'}
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="취소"
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                title="삭제"
              >
                🗑️
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}