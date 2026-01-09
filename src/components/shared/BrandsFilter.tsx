'use client'
import React, { useState } from 'react'
import useFilterStore from '@/store/FilterStore'
import { categorizeByName, filterItems } from '@/utils/utils'
import CheckBoxTree from '@/components/widgets/CheckboxTree'

type BrandsFilterProps = {
  selectedBrands: number[]
}

const BrandsFilter: React.FC<BrandsFilterProps> = ({ selectedBrands }) => {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const brands = useFilterStore((state) => state.brands)
  const categorizedBrands = categorizeByName(brands)
  const filteredBrands = filterItems(categorizedBrands, searchTerm)
  const filteredBrandInitials = Object.keys(filteredBrands)

  const toggleBrand = useFilterStore((state) => state.toggleBrand)
  return (
    <>
      <div className="h-full">
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-4 h-4 text-gray-500"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="search"
            id="default-search"
            className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300"
            placeholder={`Поиск по ${brands.length} брендам`}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
            }}
          />
        </div>
        <div className="mt-4 overflow-y-scroll">
          {filteredBrandInitials.length > 0 ? (
            <>
              {filteredBrandInitials.map((initial) => (
                <div key={initial}>
                  <span>{initial}</span>
                  <CheckBoxTree
                    items={categorizedBrands[initial]}
                    toggleItem={toggleBrand}
                    selectedItems={selectedBrands}
                  />
                </div>
              ))}
            </>
          ) : (
            <div>
              Ничего не найдено, попробуйте изменить запрос и мы поищем ещё
              раза.
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default BrandsFilter
