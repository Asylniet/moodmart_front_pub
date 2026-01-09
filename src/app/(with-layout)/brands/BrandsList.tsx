import { Element } from 'react-scroll'
import Link from 'next/link'
import React from 'react'
import { CategorizedItems } from '@/utils/utils'
import { Tag } from '@/core/type/tag.type'

type BrandsListProps = {
  filteredBrandsData: CategorizedItems<Tag>
}

export const BrandsList: React.FC<BrandsListProps> = ({
  filteredBrandsData,
}) => {
  const keys = Object.keys(filteredBrandsData)
  return (
    <>
      {keys.length === 0 && (
        <p className="text-center">
          Бренды не найдены, попробуйте изменить запрос и мы поищем ещё раза.
        </p>
      )}
      {keys.map((section) => {
        const sectionLength = filteredBrandsData[section].length
        return (
          <div key={section + 20}>
            <Element
              key={section}
              name={section}
              className="mb-10 font-medium max-w-[1280px] mx-auto"
            >
              <h2 className="text-xl md:text-2xl mb-2">
                {section}{' '}
                <span className="text-gray text-sm">
                  ({sectionLength} бренд
                  {sectionLength > 1 && sectionLength < 5 ? 'а' : ''}
                  {sectionLength > 4 ? 'ов' : ''})
                </span>
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-4">
                {filteredBrandsData[section].map((brand) => (
                  <Link
                    key={brand.id}
                    className="text-black text-sm md:text-base cursor-pointer truncate hover:underline"
                    href={`/catalog?brand=${brand.name}&brandId=${brand.id}`}
                  >
                    {brand.name}
                  </Link>
                ))}
              </div>
            </Element>
          </div>
        )
      })}
    </>
  )
}
