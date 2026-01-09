'use client'

import React from 'react'
import { Category } from '@/core/type/category.type'

type CategoryContext = {
  categories: Category[]
}

const CategoryContext = React.createContext<CategoryContext | undefined>(
  undefined,
)

type CategoryProviderProps = React.PropsWithChildren<{
  categories: Category[]
}>

export const CategoryProvider: React.FC<CategoryProviderProps> = ({
  children,
  categories,
}) => {
  const memoizedCategories: CategoryContext = React.useMemo(
    () => ({ categories }),
    [categories],
  )
  return (
    <CategoryContext.Provider value={memoizedCategories}>
      {children}
    </CategoryContext.Provider>
  )
}

export const useCategoryProvider = () => {
  const context = React.useContext(CategoryContext)

  if (!context) {
    throw new Error(
      'useCategoryProvider must be used within a categoryProvider',
    )
  }

  return context
}
