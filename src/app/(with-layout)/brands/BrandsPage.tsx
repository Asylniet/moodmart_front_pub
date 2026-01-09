'use client'
import Breadcrumb from '@/components/shared/Breadcrumb'
import React, { useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { Tag } from '@/core/type/tag.type'
import Button from '@/components/shared/Button'
import { cn } from '@/utils/cn'
import { SearchIcon } from '@/components/shared/icons/searchIcon'
import { categorizeByName, filterItems, initials } from '@/utils/utils'
import { BrandsList } from '@/app/(with-layout)/brands/BrandsList'

type BrandsPageProps = {
  brands: Tag[]
}

const BrandsPage: React.FC<BrandsPageProps> = ({ brands }) => {
  const [inputTerm, setInputTerm] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState<string>('')

  const categorizedBrands = categorizeByName(brands)
  const filteredBrandsData = filterItems(categorizedBrands, searchTerm)

  const filteredBrandInitials = Object.keys(categorizedBrands)
  return (
    <div className="mx-auto max-w-screen-4xl pt-2 pb-2 px-4 md:pt-4 md:pb-4 md:px-4 lg:px-20 mt-24">
      <Breadcrumb />
      <div className="flex justify-center my-8">
        <div className="flex flex-col gap-6 justify-center">
          {initials.map((initial) => (
            <nav
              key={initial.name}
              className="flex flex-wrap overflow-x-auto justify-center gap-4"
            >
              {initial.alphabet.map((letter) => (
                <ScrollLink
                  key={letter}
                  to={letter}
                  smooth={true}
                  duration={500}
                  offset={-100}
                  className={cn(
                    'text-black text-lg cursor-pointer whitespace-nowrap hover:underline opacity-50',
                    {
                      'opacity-100': filteredBrandInitials.includes(letter),
                    },
                  )}
                >
                  {letter}
                </ScrollLink>
              ))}
            </nav>
          ))}
        </div>
      </div>

      <div className="flex justify-center mb-6">
        <div className="flex border border-gray-300 w-full md:w-2/3 lg:w-1/2">
          <span className="flex items-center pl-2">
            <SearchIcon color={'gray'} />
          </span>
          <input
            type="text"
            value={inputTerm}
            onChange={(e) => {
              setInputTerm(e.target.value)
              setSearchTerm(e.target.value)
            }}
            placeholder={`Поиск по ${brands.length} брендам`}
            className="w-full p-2 focus:outline-none"
          />
          <Button variant="primary" onClick={() => setSearchTerm(inputTerm)}>
            Найти
          </Button>
        </div>
      </div>
      <BrandsList filteredBrandsData={filteredBrandsData} />
    </div>
  )
}

export default BrandsPage
