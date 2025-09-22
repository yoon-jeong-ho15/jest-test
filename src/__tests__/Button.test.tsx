import { render, screen, fireEvent } from '@testing-library/react'
import Button from '../components/Button'

describe('Button 컴포넌트', () => {
  it('텍스트가 올바르게 렌더링된다', () => {
    render(<Button>클릭하세요</Button>)
    expect(screen.getByText('클릭하세요')).toBeInTheDocument()
  })

  it('클릭 이벤트가 올바르게 호출된다', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>클릭하세요</Button>)

    fireEvent.click(screen.getByText('클릭하세요'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('disabled 상태에서는 클릭이 작동하지 않는다', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick} disabled>클릭하세요</Button>)

    fireEvent.click(screen.getByText('클릭하세요'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('primary variant 스타일이 적용된다', () => {
    render(<Button variant="primary">Primary</Button>)
    const button = screen.getByText('Primary')
    expect(button).toHaveClass('bg-blue-500', 'text-white')
  })

  it('secondary variant 스타일이 적용된다', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByText('Secondary')
    expect(button).toHaveClass('bg-gray-200', 'text-gray-900')
  })
})