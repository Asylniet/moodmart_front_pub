'use client'

import React from 'react'
import { ProductCard } from '@/components/widgets/ProductCard'
import Breadcrumb from '@/components/shared/Breadcrumb'
import { CloseIcon } from '@/components/shared/icons/closeIcon'
import CartSummary from '@/components/widgets/CartSummary'
import { Button } from '@nextui-org/react'
import { useAuth } from '@/providers/AuthProvider'
import { useDeleteCart } from '@/hooks/useDeleteCart'
import { useClearCart } from '@/hooks/useClearCart'
import Link from 'next/link'
import { useGetCart } from '@/hooks/useGetCart'

const CartPage: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const { data, status } = useGetCart(isAuthenticated)
  const { mutate: deleteCart } = useDeleteCart()
  const { mutate: clearServerCart } = useClearCart()

  const handleRemoveProduct = (cart_id: number) => {
    if (isAuthenticated) {
      deleteCart(cart_id)
    }
  }

  const handleClearCart = () => {
    if (isAuthenticated) {
      clearServerCart(data?.id!)
    }
  }

  if (status === 'pending') {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        Загрузка...
      </div>
    )
  }

  const totalItems = data?.carts?.reduce(
    (total, product) => total + (product?.quantity || 0),
    0,
  )

  return (
    <div className="mt-32 mx-4 md:mx-[80.5px] mb-[60px]">
      <Breadcrumb />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <h1 className="font-sans text-[32px] md:text-[56px] font-regular">
          корзина
          <span className="text-lg md:text-xl font-serif ml-4">
            {totalItems} шт
          </span>
        </h1>
        {data?.carts?.length! > 0 && (
          <span
            className="cursor-pointer text-lg md:text-xl mt-4 md:mt-0"
            onClick={handleClearCart}
          >
            Удалить все
          </span>
        )}
      </div>
      <div className="flex flex-col lg:flex-row">
        <div className="flex-1">
          {data?.carts?.length! > 0 ? (
            data?.carts
              .sort((a, b) =>
                a.item_details.name > b.item_details.name ? 1 : 0,
              )
              .map((cartItem) => (
                <div
                  key={cartItem.id}
                  className="mb-6 mt-8 flex justify-between items-start"
                >
                  <ProductCard
                    product={cartItem.item_details}
                    type="vertical"
                    cartLayout
                  />
                  <Button
                    isIconOnly
                    className="mt-2 text-red-500"
                    onClick={() => handleRemoveProduct(cartItem.id)}
                  >
                    <CloseIcon color="black" />
                  </Button>
                </div>
              ))
          ) : (
            <div>
              <p>Ваша корзина пуста</p>
              <Link href="/catalog" className="flex justify-center" passHref>
                <Button color="primary" className="mt-4 text-white">
                  Перейти в каталог
                </Button>
              </Link>
            </div>
          )}
        </div>
        {data?.carts?.length! > 0 && (
          <div className="w-full lg:w-1/3 ml-0 lg:ml-8 mt-8">
            <CartSummary cart={data!} />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartPage
