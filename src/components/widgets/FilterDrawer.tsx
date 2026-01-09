'use client'
import React from 'react'
import Drawer from 'react-modern-drawer'
import 'react-modern-drawer/dist/index.css'
import { CloseIcon } from '../shared/icons/closeIcon'
import DropdownFilter from '../shared/DropdownFilter'
import Button from '@/components/shared/Button'
import { useHandleDrawerSize } from '@/hooks/useUpdateDrawerSize'
import { useLockScroll } from '@/hooks/useLockScroll'
import { useGetFilterOptions } from '@/hooks/useGetFilterOptions'
import { useFilterDrawer } from '@/hooks/useFilterDrawer'
import { useHandleCategories } from '@/hooks/useHandleCategories'
import { useHandleBrands } from '@/hooks/useHandleBrands'
import { useSyncFilterOptions } from '@/hooks/useSyncFilterOptions'

interface FilterDrawerProps {
  isOpen: boolean
  toggleDrawer: () => void
}

const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  toggleDrawer,
}) => {
  const { categories, selectedCategories } = useHandleCategories()
  const { brands, selectedBrands, isSuccess: brandsSucces } = useHandleBrands()

  useSyncFilterOptions({ brandsSucces, categories, brands })

  const { handleResetAllFilters, handleApply } = useFilterDrawer(
    toggleDrawer,
    selectedCategories,
    selectedBrands,
  )
  const filterOptions = useGetFilterOptions(selectedCategories, selectedBrands)

  const drawerSize = useHandleDrawerSize()
  useLockScroll(isOpen)
  return (
    <>
      <Drawer
        open={isOpen}
        onClose={toggleDrawer}
        direction="left"
        className="filter-drawer overflow-auto"
        size={drawerSize}
        overlayColor="rgba(0, 0, 0, 0.5)"
      >
        <div className="pt-4 px-5 font-serif h-full flex flex-col">
          <div className="flex justify-end">
            <CloseIcon
              onClick={toggleDrawer}
              className=""
              color="var(--black)"
            />
          </div>
          <div className="flex items-baseline mb-5">
            <h3 className="text-h3 mr-4">фильтры</h3>
            <Button variant="ghost" onClick={handleResetAllFilters}>
              сбросить все
            </Button>
          </div>
          {filterOptions.map((option) => (
            <DropdownFilter
              key={option.name}
              initOpen={option.initOpen}
              name={option.name}
              button={option.button}
              unCheck={option.unCheck}
              subtitle={option.subtitle}
            >
              {option.children}
            </DropdownFilter>
          ))}
          <div className="sticky bottom-0 left-0 p-4 max-sm:pb-10 flex justify-end z-10 bg-white/80 backdrop-blur-sm mt-auto">
            <Button variant="primary" onClick={handleApply}>
              Применить
            </Button>
          </div>
        </div>
      </Drawer>
    </>
  )
}

export default FilterDrawer
