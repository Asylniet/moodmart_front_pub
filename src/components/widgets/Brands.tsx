import React from 'react'
import Button from '../shared/Button'
import { Tag } from '@/core/type/tag.type'
import Link from 'next/link'
import { categorizeByName } from '@/utils/utils'
import { BrandsList } from '@/app/(with-layout)/brands/BrandsList'
import { Element } from 'react-scroll'

interface BrandsProps {
  brands: Tag[]
}

const Brands: React.FC<BrandsProps> = ({ brands }) => {
  const categorizedBrands = categorizeByName(brands)
  const keys = Object.keys(categorizedBrands)
  return (
    <div className="mb-32">
      <div className="flex items-center mb-10">
        <h2 className="text-2xl lg:text-h2 font-bold">Бренды</h2>
        <Link href={'/brands'}>
          <Button variant="transparent" className="flex whitespace-nowrap">
            Перейти
          </Button>
        </Link>
      </div>
      <div>
        {keys.map((section) => {
          const sectionLength = categorizedBrands[section].length
          return (
            <div key={section + 20}>
              <div key={section} className="mb-10 font-medium">
                <h2 className="text-xl md:text-2xl mb-2">
                  {section}{' '}
                  <span className="text-gray text-sm">
                    ({sectionLength} бренд
                    {sectionLength > 1 && sectionLength < 5 ? 'а' : ''}
                    {sectionLength > 4 ? 'ов' : ''})
                  </span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-4">
                  {categorizedBrands[section].map((brand) => (
                    <Link
                      key={brand.id}
                      className="text-black text-sm md:text-base cursor-pointer truncate hover:underline"
                      href={`/catalog?brand=${brand.name}&brandId=${brand.id}`}
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Brands
