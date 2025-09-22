'use client'

import { useState } from 'react'
import Button from './Button'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <h2 className="text-2xl font-bold">카운터</h2>
      <div className="text-4xl font-mono" data-testid="count-display">
        {count}
      </div>
      <div className="flex gap-2">
        <Button onClick={() => setCount(count - 1)} variant="secondary">
          -1
        </Button>
        <Button onClick={() => setCount(0)} variant="secondary">
          리셋
        </Button>
        <Button onClick={() => setCount(count + 1)}>
          +1
        </Button>
      </div>
    </div>
  )
}