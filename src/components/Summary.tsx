import { TransactionSummary } from '@/types'

interface SummaryProps {
  summary: TransactionSummary
  className?: string
}

export default function Summary({ summary, className = '' }: SummaryProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount)
  }

  const getBalanceColor = (balance: number) => {
    if (balance > 0) return 'text-green-600'
    if (balance < 0) return 'text-red-600'
    return 'text-gray-600'
  }

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">💼 재정 현황</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-700 border-b pb-2">전체</h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">총 수입</span>
              <span className="text-green-600 font-semibold">
                {formatCurrency(summary.totalIncome)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">총 지출</span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(summary.totalExpense)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-gray-900 font-medium">잔액</span>
              <span className={`font-bold text-lg ${getBalanceColor(summary.balance)}`}>
                {formatCurrency(summary.balance)}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-700 border-b pb-2">이번 달</h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">수입</span>
              <span className="text-green-600 font-semibold">
                {formatCurrency(summary.thisMonth.income)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">지출</span>
              <span className="text-red-600 font-semibold">
                {formatCurrency(summary.thisMonth.expense)}
              </span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-gray-900 font-medium">잔액</span>
              <span className={`font-bold text-lg ${getBalanceColor(summary.thisMonth.balance)}`}>
                {formatCurrency(summary.thisMonth.balance)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}