'use client'
import { FilterIcon } from '../shared/icons/filterIcon'
import DropdownMenu from '../shared/Dropdown'
import FilterDrawer from './FilterDrawer'
import React, { Suspense, useState } from 'react'
import Button from '@/components/shared/Button'

const sortingOptions = [
  { label: 'без сортировки', value: '' },
  { label: 'по возрастанию', value: '+sale_price' },
  { label: 'по убыванию', value: '-sale_price' },
  { label: 'по рейтингу', value: '-average_rating' },
] as const

interface FiltersProps {
  quantity?: number
  className?: string
  areFiltersApplied?: boolean
}

const Filters: React.FC<FiltersProps> = ({
  quantity,
  className = '',
  areFiltersApplied,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const toggleDrawer = () => {
    setIsDrawerOpen((prevState) => !prevState)
  }

  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <div
        className={`flex flex-wrap gap-4 items-center font-sans justify-between ${className}`}
      >
        <div className="flex items-center">
          <Button
            onClick={toggleDrawer}
            variant="transparent"
            className="text-black pl-0"
          >
            <FilterIcon color="var(--black)" />
            фильтр
            {areFiltersApplied && (
              <div className="bg-primary w-3 h-3 rounded-full absolute top-3 right-3" />
            )}
          </Button>
          <FilterDrawer isOpen={isDrawerOpen} toggleDrawer={toggleDrawer} />
          <p className="mr-6">|</p>
          <p>{quantity} продуктов</p>
        </div>
        <DropdownMenu options={sortingOptions} />
      </div>
    </Suspense>
  )
}

export default Filters
