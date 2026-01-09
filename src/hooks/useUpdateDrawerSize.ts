import { useEffect, useState } from 'react'

export const useHandleDrawerSize = () => {
  const [drawerSize, setDrawerSize] = useState<number | string>(501)
  useEffect(() => {
    const updateDrawerSize = () => {
      if (window.innerWidth <= 640) {
        setDrawerSize('100vw')
      } else {
        setDrawerSize(501)
      }
    }
    updateDrawerSize()
    window.addEventListener('resize', updateDrawerSize)
    return () => {
      window.removeEventListener('resize', updateDrawerSize)
    }
  }, [setDrawerSize])

  return drawerSize
}
