import { FC, useCallback, useEffect, useRef, useState } from 'react'
import '@/app/ui/PriceRange.css'
import useFilterStore from '@/store/FilterStore'

const MAX_NUMBER = 200000
const MIN_NUMBER = 0
const STEP = 2000

export type PriceRangeProps = {}

const PriceRange: FC<PriceRangeProps> = () => {
  const [maxPriceValue, setMaxPriceValue] = useState('')
  const [minPriceValue, setMinPriceValue] = useState('')
  const priceRange = useFilterStore((state) => state.priceRange)
  const setMinPrice = useFilterStore((state) => state.setMinPrice)
  const setMaxPrice = useFilterStore((state) => state.setMaxPrice)
  const range = useRef<HTMLDivElement>(null)
  const resetFilters = useFilterStore((state) => state.resetFilters)

  const getPercent = useCallback(
    (value: number) =>
      Math.round(((value - MIN_NUMBER) / (MAX_NUMBER - MIN_NUMBER)) * 100),
    [],
  )

  const parseInputValue = (input: string): number => {
    const trimmedValue = input.replace(/\s/g, '')
    if (!trimmedValue) return 0
    return parseInt(trimmedValue, 10)
  }
  const formatNumber = (number: number): string => {
    return number.toLocaleString('ru-RU')
  }

  const validateMinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsedValue = parseInputValue(maxPriceValue)
    const value = Math.min(parsedValue, MAX_NUMBER)

    if (value > MAX_NUMBER - STEP) {
      setMinPrice(MAX_NUMBER - STEP)
      setMaxPrice(MAX_NUMBER)
      return
    }

    if (value > priceRange.max - STEP) {
      setMaxPrice(MAX_NUMBER)
      setMinPrice(value)
    } else {
      setMinPrice(value)
    }
  }

  const validateMaxInput = () => {
    const parsedValue = parseInputValue(maxPriceValue)
    const value = Math.min(parsedValue, MAX_NUMBER)

    if (value < STEP) {
      setMaxPrice(priceRange.min + STEP)
      setMaxPriceValue(String(priceRange.min + STEP))
      return
    }

    if (value < priceRange.min + STEP) {
      setMinPrice(0)
    }

    setMaxPrice(value)
    setMaxPriceValue(String(value))
  }

  const handleMinRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(e.target.value), priceRange.max - STEP)
    setMinPrice(value)
  }

  const handleMaxRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(Number(e.target.value), priceRange.min + STEP)
    setMaxPrice(value)
  }

  useEffect(() => {
    const current = range.current
    return () => {
      resetFilters()
      if (current) {
        current.style.left = '0%' // Reset range position
        current.style.width = '100%' // Reset range width
      }
    }
  }, [resetFilters])

  // Set width of the range to decrease from the left side
  useEffect(() => {
    const minPercent = getPercent(priceRange.min)
    const maxPercent = getPercent(priceRange.max)

    if (range.current) {
      range.current.style.left = `${minPercent}%`
      range.current.style.width = `${maxPercent - minPercent}%`
    }

    setMinPriceValue(String(priceRange.min))
    setMaxPriceValue(String(priceRange.max))
  }, [
    priceRange.min,
    priceRange.max,
    getPercent,
    setMaxPriceValue,
    setMinPriceValue,
  ])

  return (
    <div className="min-h-32">
      <div className="flex justify-between w-full mb-5">
        <div className="input-box">
          <label>ОТ</label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={
                isNaN(parseInt(minPriceValue))
                  ? 0
                  : formatNumber(parseInputValue(minPriceValue))
              }
              onChange={(e) => setMinPriceValue(e.target.value)}
              onBlur={validateMinInput}
            />
            <h3 className="absolute right-2">₸</h3>
          </div>
        </div>
        <div className="input-box">
          <label>ДО</label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={
                isNaN(parseInt(maxPriceValue))
                  ? 0
                  : formatNumber(parseInputValue(maxPriceValue))
              }
              onChange={(e) => setMaxPriceValue(e.target.value)}
              onBlur={validateMaxInput}
            />
            <h3 className="absolute right-2">₸</h3>
          </div>
        </div>
      </div>
      <div className="relative w-full">
        <input
          type="range"
          min={MIN_NUMBER}
          max={MAX_NUMBER}
          step={STEP}
          value={priceRange.min || 0}
          onChange={handleMinRangeChange}
          className="thumb thumb--left"
          style={{ zIndex: priceRange.min > priceRange.max - STEP ? 5 : '' }}
        />
        <input
          type="range"
          min={MIN_NUMBER}
          max={MAX_NUMBER}
          step={STEP}
          value={priceRange.max || 0}
          onChange={handleMaxRangeChange}
          className="thumb thumb--right"
        />
        <div className="slider__track" />
        <div ref={range} className="slider__range" />
      </div>
    </div>
  )
}

export default PriceRange
