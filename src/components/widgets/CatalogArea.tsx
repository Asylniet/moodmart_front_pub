import React, { useState } from 'react'
import { CatalogArrowRight } from '../shared/icons/catalogArrowRight'
import { Category } from '@/core/type/category.type'
import Link from 'next/link'

type CategoryPath = {
  id: number
  name: string
}

type CatalogAreaProps = {
  categories: Category[]
  onClick?: () => void
}

const CategoryColumn = ({
  categories,
  level,
  onHover,
  currentPath,
  onClick,
}: {
  categories: Category[]
  level: number
  onHover: (category: Category, level: number) => void
  currentPath: CategoryPath[]
  onClick?: () => void
}) => (
  <div className="min-w-64">
    <ul className="space-y-3">
      {categories.map((category) => (
        <li key={category.id} onMouseEnter={() => onHover(category, level)}>
          <Link
            className={`flex justify-between items-center space-x-12 hover:text-primary transition-colors ${
              currentPath[level]?.id === category.id ? 'text-primary' : ''
            }`}
            onClick={onClick}
            href={`/catalog?category_id=${category.id}`}
          >
            <span>{category.name}</span>
            {category.subcategories?.length > 0 && <CatalogArrowRight />}
          </Link>
        </li>
      ))}
    </ul>
  </div>
)

export const CatalogArea: React.FC<CatalogAreaProps> = ({
  categories,
  onClick,
}) => {
  const [categoryPath, setCategoryPath] = useState<CategoryPath[]>([])

  const handleCategoryHover = (category: Category, level: number) => {
    setCategoryPath((prev) => {
      const newPath = prev.slice(0, level)
      return [...newPath, { id: category.id, name: category.name }]
    })
  }

  const getSubcategoriesForLevel = (level: number): Category[] => {
    if (level === 0) return categories

    let currentCategories = categories
    for (let i = 0; i < level; i++) {
      const categoryId = categoryPath[i]?.id
      if (!categoryId) return []

      const nextCategory = currentCategories.find(
        (cat) => cat.id === categoryId,
      )
      if (!nextCategory?.subcategories) return []

      currentCategories = nextCategory.subcategories
    }

    return currentCategories
  }

  return (
    <div className="p-2">
      <div className="flex space-x-12 overflow-scroll scrollbar-hidden">
        {Array.from({ length: 10 }).map((_, index) => {
          const subcategories = getSubcategoriesForLevel(index)
          if (!subcategories.length) return null

          return (
            <CategoryColumn
              key={index}
              categories={subcategories}
              level={index}
              onClick={onClick}
              onHover={handleCategoryHover}
              currentPath={categoryPath}
            />
          )
        })}
      </div>
    </div>
  )
}
