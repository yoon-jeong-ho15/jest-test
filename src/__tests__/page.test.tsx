import { render, screen, waitFor } from '@testing-library/react'
import Home from '../app/page'

// API 모킹
jest.mock('../lib/api', () => ({
  transactionApi: {
    getAll: jest.fn().mockResolvedValue({
      data: [],
      success: true,
      message: '거래 내역을 성공적으로 불러왔습니다.'
    }),
    getSummary: jest.fn().mockResolvedValue({
      data: {
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        thisMonth: {
          income: 0,
          expense: 0,
          balance: 0
        }
      },
      success: true,
      message: '요약 정보를 성공적으로 불러왔습니다.'
    })
  }
}))

describe('가계부 홈 페이지', () => {
  it('페이지 제목이 렌더링된다', async () => {
    render(<Home />)

    await waitFor(() => {
      expect(screen.getByText('💰 가계부')).toBeInTheDocument()
    })
  })

  it('재정 현황 섹션이 표시된다', async () => {
    render(<Home />)

    await waitFor(() => {
      expect(screen.getByText('💼 재정 현황')).toBeInTheDocument()
    })
  })

  it('거래 추가 버튼이 있다', async () => {
    render(<Home />)

    await waitFor(() => {
      expect(screen.getByText('거래 추가')).toBeInTheDocument()
    })
  })

  it('거래 내역 섹션이 표시된다', async () => {
    render(<Home />)

    await waitFor(() => {
      expect(screen.getByText('거래 내역')).toBeInTheDocument()
    })
  })
})