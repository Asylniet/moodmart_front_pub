'use client'
import React, { useEffect } from 'react'
import Breadcrumb from '@/components/shared/Breadcrumb'
import { ProductCard } from '@/components/widgets/ProductCard'
import useFavoriteStore from '@/store/favorite'
import Filters from '@/components/widgets/Filters'
import { useGetFavorites } from '@/hooks/useGetFavorites'
import { useAuth } from '@/providers/AuthProvider'
import { useQueryClient } from '@tanstack/react-query'

type FavoritePageProps = {}

const FavoritePage: React.FC<FavoritePageProps> = ({}) => {
  const { favorites: localFavorites, syncFavorites } = useFavoriteStore()
  const {
    data: serverFavorites,
    isLoading: isLoadingServer,
    isError: isErrorServer,
  } = useGetFavorites()
  const { status } = useAuth()
  const queryClient = useQueryClient()

  useEffect(() => {
    if (status === 'authenticated' && serverFavorites) {
      syncFavorites(serverFavorites.results, status, queryClient)
    }
  }, [status, serverFavorites, syncFavorites, queryClient])

  const isLoading = status === 'authenticated' ? isLoadingServer : false
  const isError = status === 'authenticated' ? isErrorServer : false
  const products =
    status === 'authenticated' ? serverFavorites?.results : localFavorites

  if (status === 'pending' || isLoading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        Загрузка...
      </div>
    )
  }

  if (products?.some((favorite) => !favorite.item.name) || isError) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        Something went wrong
      </div>
    )
  }

  return (
    <div className="mt-32 mx-4 md:mx-[80.5px] mb-[60px]">
      <Breadcrumb />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <h1 className="font-sans text-[32px] md:text-[56px] font-regular">
          Избранное
        </h1>
      </div>
      <Filters className="mt-8" quantity={localFavorites.length} />
      {products && products.length > 0 ? (
        <div className="grid justify-center 2xl:grid-cols-5 gap-x-8 gap-y-8 my-10 lg:grid-cols-4 md:grid-cols-3">
          {products.map((favorite) => (
            <ProductCard
              key={favorite.item.id}
              product={favorite.item}
              type="horizontal"
            />
          ))}
        </div>
      ) : (
        <p className="mt-6">Нет избранных товаров</p>
      )}
    </div>
  )
}

export default FavoritePage
