'use client'
import React from 'react'
import { Button, cn } from '@nextui-org/react'
import { ArrowUpIcon } from 'lucide-react'
import { throttle } from '@/utils/throttle'

const SCROLL_BUTTON_APPEAR_TRESHOLD = 100

export const ScrollUpButton = () => {
  const [scrollY, setScrollY] = React.useState<number>(0)

  React.useEffect(() => {
    const scrollHandler = throttle(() => {
      setScrollY(window.scrollY)
    }, 200)

    window.addEventListener('scroll', scrollHandler)

    return () => {
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  const handleScrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <Button
      color="secondary"
      variant="solid"
      className={cn(
        'opacity-0 visible px-2 min-w-0 rounded-full aspect-square transition-opacity bg-white',
        {
          'opacity-100 visible': scrollY > SCROLL_BUTTON_APPEAR_TRESHOLD,
        },
      )}
      size="lg"
      onClick={handleScrollUp}
    >
      <ArrowUpIcon />
    </Button>
  )
}
