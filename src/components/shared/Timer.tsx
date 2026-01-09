'use client'
import React, { useEffect, useState, useRef } from 'react'
import { ClockIcon } from './icons/clockIcon'

interface TimerProps {
  seconds: number
  className?: string
}

const Timer: React.FC<TimerProps> = ({ seconds, className }) => {
  const [time, setTime] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const secondsRef = useRef(seconds)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (secondsRef.current > 0) {
      interval = setInterval(() => {
        const days = Math.floor(secondsRef.current / (3600 * 24))
        const hours = Math.floor((secondsRef.current % (3600 * 24)) / 3600)
        const minutes = Math.floor((secondsRef.current % 3600) / 60)
        const seconds = Math.floor(secondsRef.current % 60)

        setTime({ days, hours, minutes, seconds })

        secondsRef.current -= 1
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`flex items-center bg-white w-fit px-3 py-2 ${className}`}>
      <ClockIcon color="var(--black)" />
      <div className="flex ml-1 items-center">
        {time.days > 1 && (
          <>
            <div className="flex flex-col items-center mr-[3px]">
              <p className="font-semi-bold">
                {time.days.toString().padStart(2, '0')}
              </p>
              <p className="text-10px text-grey font-medium">дней</p>
            </div>
            :
          </>
        )}
        <div className="flex flex-col items-center mx-[3px]">
          <p className="font-semi-bold">
            {time.hours.toString().padStart(2, '0')}
          </p>
          <p className="text-10px text-grey font-medium">часов</p>
        </div>
        :
        <div className="flex flex-col items-center ml-[3px]">
          <p className="font-semi-bold">
            {time.minutes.toString().padStart(2, '0')}
          </p>
          <p className="text-10px text-grey font-medium">минут</p>
        </div>
        :
        <div className="flex flex-col items-center ml-[3px]">
          <p className="font-semi-bold">
            {time.seconds.toString().padStart(2, '0')}
          </p>
          <p className="text-10px text-grey font-medium">секунд</p>
        </div>
      </div>
    </div>
  )
}

export default Timer
