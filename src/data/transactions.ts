import { Transaction } from '@/types'

export const fakeTransactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    amount: 3000000,
    category: '급여',
    description: '12월 급여',
    date: '2024-12-01',
    createdAt: '2024-12-01T09:00:00Z',
    updatedAt: '2024-12-01T09:00:00Z'
  },
  {
    id: '2',
    type: 'expense',
    amount: 50000,
    category: '식비',
    description: '주간 장보기',
    date: '2024-12-02',
    createdAt: '2024-12-02T10:30:00Z',
    updatedAt: '2024-12-02T10:30:00Z'
  },
  {
    id: '3',
    type: 'expense',
    amount: 15000,
    category: '교통비',
    description: '지하철 정기권',
    date: '2024-12-03',
    createdAt: '2024-12-03T08:15:00Z',
    updatedAt: '2024-12-03T08:15:00Z'
  },
  {
    id: '4',
    type: 'expense',
    amount: 120000,
    category: '문화생활',
    description: '영화관람 및 저녁식사',
    date: '2024-12-05',
    createdAt: '2024-12-05T19:30:00Z',
    updatedAt: '2024-12-05T19:30:00Z'
  },
  {
    id: '5',
    type: 'income',
    amount: 100000,
    category: '부수입',
    description: '프리랜서 작업',
    date: '2024-12-07',
    createdAt: '2024-12-07T14:20:00Z',
    updatedAt: '2024-12-07T14:20:00Z'
  },
  {
    id: '6',
    type: 'expense',
    amount: 80000,
    category: '생활용품',
    description: '생필품 구매',
    date: '2024-12-10',
    createdAt: '2024-12-10T16:45:00Z',
    updatedAt: '2024-12-10T16:45:00Z'
  },
  {
    id: '7',
    type: 'expense',
    amount: 25000,
    category: '통신비',
    description: '휴대폰 요금',
    date: '2024-12-12',
    createdAt: '2024-12-12T11:00:00Z',
    updatedAt: '2024-12-12T11:00:00Z'
  },
  {
    id: '8',
    type: 'expense',
    amount: 200000,
    category: '의류',
    description: '겨울옷 구매',
    date: '2024-12-15',
    createdAt: '2024-12-15T13:30:00Z',
    updatedAt: '2024-12-15T13:30:00Z'
  },
  {
    id: '9',
    type: 'income',
    amount: 50000,
    category: '용돈',
    description: '부모님 용돈',
    date: '2024-12-18',
    createdAt: '2024-12-18T12:00:00Z',
    updatedAt: '2024-12-18T12:00:00Z'
  },
  {
    id: '10',
    type: 'expense',
    amount: 35000,
    category: '의료비',
    description: '병원 진료비',
    date: '2024-12-20',
    createdAt: '2024-12-20T15:15:00Z',
    updatedAt: '2024-12-20T15:15:00Z'
  }
]