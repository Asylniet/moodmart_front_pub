import { useEffect, useState, useCallback, useRef } from 'react'

type CountdownProps = {
  initialTime: number
  onEnd?: () => void
}

export const useCountdown = ({ initialTime, onEnd }: CountdownProps) => {
  const [timeRemaining, setTimeRemaining] = useState(initialTime)
  const timerInterval = useRef<NodeJS.Timeout | null>(null)

  const isEnded = timeRemaining === 0

  const startTimer = useCallback(() => {
    timerInterval.current = setInterval(() => {
      setTimeRemaining((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerInterval.current!)
          onEnd && onEnd()
          return 0
        }
        return prevTime - 1
      })
    }, 1000)
  }, [onEnd])

  const startOver = useCallback(
    (time?: number) => {
      setTimeRemaining(time || initialTime)
      if (timerInterval.current) {
        clearInterval(timerInterval.current)
      }
      startTimer()
    },
    [initialTime, startTimer],
  )

  useEffect(() => {
    startTimer()
    return () => {
      if (timerInterval.current) {
        clearInterval(timerInterval.current)
      }
    }
  }, [startTimer])

  const hours = Math.floor(timeRemaining / 3600)
  const minutes = Math.floor((timeRemaining % 3600) / 60)
  const seconds = timeRemaining % 60

  return {
    hours,
    minutes,
    seconds,
    isEnded,
    startOver,
  }
}
