import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from '../components/Counter'

describe('Counter 컴포넌트', () => {
  it('초기값 0으로 렌더링된다', () => {
    render(<Counter />)
    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })

  it('+1 버튼을 클릭하면 카운트가 증가한다', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementButton = screen.getByText('+1')
    await user.click(incrementButton)

    expect(screen.getByTestId('count-display')).toHaveTextContent('1')
  })

  it('-1 버튼을 클릭하면 카운트가 감소한다', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const decrementButton = screen.getByText('-1')
    await user.click(decrementButton)

    expect(screen.getByTestId('count-display')).toHaveTextContent('-1')
  })

  it('리셋 버튼을 클릭하면 카운트가 0으로 돌아간다', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    // 먼저 카운트를 증가시킨다
    const incrementButton = screen.getByText('+1')
    await user.click(incrementButton)
    await user.click(incrementButton)
    expect(screen.getByTestId('count-display')).toHaveTextContent('2')

    // 리셋 버튼을 클릭한다
    const resetButton = screen.getByText('리셋')
    await user.click(resetButton)

    expect(screen.getByTestId('count-display')).toHaveTextContent('0')
  })

  it('여러 번 클릭해도 올바르게 작동한다', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementButton = screen.getByText('+1')

    await user.click(incrementButton)
    await user.click(incrementButton)
    await user.click(incrementButton)

    expect(screen.getByTestId('count-display')).toHaveTextContent('3')
  })
})