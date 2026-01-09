'use client'

import React, { Fragment, useState } from 'react'
import Image from 'next/image'
import { HeartIcon } from '../shared/icons/heartIcon'
import { FavoriteDarkIcon } from '../shared/icons/favoriteDarkIcon'
import useFavoriteStore from '@/store/favorite'
import { Product } from '@/core/type/product.type'
import CartAlertModal from './CartAlertModal'
import { Button } from '@nextui-org/react'
import { cn } from '@/utils/cn'
import Link from 'next/link'
import { useAuth } from '@/providers/AuthProvider'
import { useCreateCart } from '@/hooks/useCreateCart'
import { useUpdateCart } from '@/hooks/useUpdateCart'
import { StarRating } from '../shared/StarRating'
import { MinusIcon } from '../shared/icons/minusIcon'
import { PlusIcon } from '../shared/icons/plusIcon'
import { useCreateFavorite } from '@/hooks/useCreateFavorites'
import { useDeleteFavorite } from '@/hooks/useDeleteFavorites'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import LoginAlertModal from '@/components/widgets/LoginAlertModal'
import { useGetCart } from '@/hooks/useGetCart'
import { LoaderIcon } from 'lucide-react'
import { capitalize } from '@/utils/string'
import { ProductCardCarousel } from '@/components/widgets/ProductCardCarousel'

type LoadedProduct = {
  product: Product
  loading?: false
  className?: string
  type?: 'horizontal' | 'vertical'
  cartLayout?: boolean
}

type LoadingProduct = {
  product?: Product
  loading: true
  className?: string
  type?: 'horizontal' | 'vertical'
  cartLayout?: boolean
}

export const ProductCard: React.FC<LoadedProduct | LoadingProduct> = ({
  product,
  loading,
  className,
  type = 'vertical',
  cartLayout = false,
}) => {
  const [showModal, setShowModal] = useState<{
    product: Product
    isAlreadyInCart: boolean
  } | null>(null)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const old_price =
    product && product.effective_discount
      ? Math.round(
          (product.sale_price! * 100) / (100 - product.effective_discount),
        )
      : 0
  const { addFavorite, favorites } = useFavoriteStore()

  const { isAuthenticated } = useAuth()
  const { data, status } = useGetCart(isAuthenticated)
  const { mutate: createCart, status: addToCartStatus } = useCreateCart(() =>
    setShowModal({ product: product!, isAlreadyInCart: false }),
  )
  const { mutate: updateCart } = useUpdateCart()
  const { mutate: createFavorite } = useCreateFavorite()
  const { mutate: deleteFavorite } = useDeleteFavorite()
  const isHoverable = useMediaQuery('(hover: hover)', { defaultValue: true })

  if (loading) {
    return (
      <div className="skeleton-loading animate-pulse">
        <div
          className={cn({
            'h-[190px] w-[275px] bg-light_grey': type === 'vertical',
            'h-[340px] w-full bg-light_grey': type !== 'vertical',
          })}
        ></div>
        <div className="mt-6">
          <div className="h-4 bg-light_grey w-1/2"></div>
          <div className="h-8 bg-light_grey mt-2"></div>
          <div className="flex items-center mt-2">
            <div className="h-4 bg-light_grey w-12"></div>
            <div className="ml-2 h-4 bg-light_grey w-20"></div>
          </div>
          <div className="mt-2 flex">
            <div className="h-4 bg-light_grey w-16"></div>
            <div className="ml-2 h-4 bg-light_grey w-20"></div>
          </div>
          <div className="mt-2 h-4 bg-light_grey w-24"></div>
        </div>
        <div className="mt-2 h-4 bg-light_grey w-24"></div>
      </div>
    )
  }

  const cartItem = data?.carts.find((item) => item.item === Number(product.id))

  const isFavorite =
    Array.isArray(favorites) &&
    favorites.some((fav) => fav.item.id === product.id)

  const handleFavoriteClick = () => {
    const favoriteItem = favorites.find((fav) => fav.item.id === product.id)
    if (isFavorite && favoriteItem) {
      deleteFavorite(favoriteItem.id)
    } else {
      if (isAuthenticated) {
        createFavorite({ item: product?.id })
      } else {
        addFavorite({ id: product.id, item: product })
      }
    }
  }

  const handleAddToCartClick = () => {
    if (cartItem) {
      setShowModal({ product, isAlreadyInCart: true })
    } else {
      if (isAuthenticated) {
        createCart(product)
      } else {
        setLoginModalOpen(true)
      }
    }
  }

  const handleIncrement = (_: React.MouseEvent) => {
    if (cartItem) {
      const newQuantity = cartItem.quantity + 1
      if (isAuthenticated) {
        updateCart({ cart_id: cartItem.id, quantity: newQuantity })
      }
    }
  }

  const handleDecrement = (_: React.MouseEvent) => {
    if (cartItem && cartItem.quantity > 1) {
      const newQuantity = cartItem.quantity - 1
      if (isAuthenticated) {
        updateCart({ cart_id: cartItem.id, quantity: newQuantity })
      }
    }
  }

  if (!product) {
    return null
  }

  const images = product.images
    ? product.images.filter((img) => !img.photo.endsWith('/'))
    : []
  const hasImages = images && images.length > 0
  const sortedImages = images.sort((a) => (a.status === 'main' ? 1 : -1))

  if (cartLayout) {
    return (
      <div
        className={cn('cursor-pointer', className, {
          flex: type === 'vertical',
          block: type !== 'vertical',
        })}
      >
        <div
          className={cn('flex items-center relative max-w-[300px]', {
            'mr-6': type === 'vertical',
            'mr-0': type !== 'vertical',
          })}
        >
          <div
            className={cn(
              'flex items-center justify-center relative max-w-full h-24 sm:h-36 lg:h-52',
              {
                'aspect-[55/38]': type === 'vertical',
                'aspect-[15/17]': type !== 'vertical',
              },
            )}
          >
            {hasImages ? (
              sortedImages.length > 1 ? (
                <div className="w-full h-full relative">
                  <ProductCardCarousel
                    images={sortedImages?.map((img) => img.photo) || []}
                    direction={type}
                  />
                </div>
              ) : (
                <Image
                  src={sortedImages[0].photo}
                  alt={product.name}
                  className={cn('object-fit h-full w-auto')}
                  width={type === 'vertical' ? 275 : 302}
                  height={type === 'vertical' ? 190 : 340}
                />
              )
            ) : (
              <h3 className="text-22px font-semibold text-wrap w-full p-2 text-center">
                Нет фото
              </h3>
            )}
          </div>
          <Button
            isIconOnly
            className="absolute top-0 right-0 m-2 cursor-pointer"
          >
            {isFavorite ? (
              <FavoriteDarkIcon onClick={handleFavoriteClick} color={''} />
            ) : (
              <HeartIcon
                color={'var(--grey)'}
                isActive={isFavorite}
                onClick={handleFavoriteClick}
              />
            )}
          </Button>
        </div>
        <div className="relative">
          <Link href={`/product/${product.id}`} className="cursor-pointer">
            <p className="text-18px font-medium mt-6 mb-2 group-hover:text-primary hover:transition duration-275 ease-in-out">
              {capitalize(product.category.name)}
            </p>
            <h3 className="text-18px font-bold mb-3.5 group-hover:text-primary hover:transition duration-275 ease-in-out">
              {product.name}
            </h3>
            <div className="flex mb-2 ">
              {product.effective_discount ? (
                <p className="mr-3 text-grey line-through text-18px group-hover:text-primary hover:transition duration-275 ease-in-out">
                  {old_price.toLocaleString('ru-RU')}₸
                </p>
              ) : null}
              <p className="text-black text-18px font-semi-bold group-hover:text-primary hover:transition duration-275 ease-in-out">
                {product.sale_price?.toLocaleString('ru-RU')} ₸
              </p>
            </div>
          </Link>
          {cartItem?.quantity ? (
            <div className="flex items-center mt-4 border rounded w-fit">
              <Button
                disabled={cartItem!.quantity === 1}
                isIconOnly
                onClick={handleDecrement}
                className="p-2 disabled:opacity-50"
              >
                <MinusIcon />
              </Button>
              <span className="mx-2">{cartItem?.quantity ?? 1}</span>
              <Button
                disabled={cartItem!.quantity >= product.quantity}
                isIconOnly
                onClick={handleIncrement}
                className="p-2 disabled:opacity-50"
              >
                <PlusIcon color={'black'} />
              </Button>
            </div>
          ) : (
            <div className="mt-4">
              Нет в наличии, можете пока сохранить в избранное и убрать из
              корзины
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <>
      {showModal && (
        <CartAlertModal
          isAlreadyInCart={showModal.isAlreadyInCart}
          product={showModal.product}
        />
      )}
      {loginModalOpen && (
        <LoginAlertModal onClose={() => setLoginModalOpen(false)} />
      )}
      <div
        className={cn('group', className, {
          'max-w-[302px]': type !== 'vertical',
          'max-w-[600px]': type === 'vertical',
        })}
      >
        <div
          className={cn('cursor-pointer', {
            'flex max-w-[600px]': type === 'vertical',
            'flex flex-col h-full max-w-[302px]': type !== 'vertical',
          })}
        >
          <div
            className={cn('relative max-w-[302px]', {
              'mr-6': type === 'vertical',
              'mr-0': type !== 'vertical',
            })}
          >
            <div
              className={cn('max-w-full h-full flex justify-center relative', {
                'aspect-[275/190]': type === 'vertical',
                'aspect-[302/340]': type !== 'vertical',
              })}
            >
              {hasImages ? (
                sortedImages.length > 1 ? (
                  <div className="w-full h-full relative">
                    <ProductCardCarousel
                      images={sortedImages?.map((img) => img.photo) || []}
                      direction={type}
                    />
                  </div>
                ) : (
                  <Image
                    src={sortedImages[0].photo}
                    alt={product.name}
                    className={cn('object-fit h-full w-auto')}
                    width={type === 'vertical' ? 275 : 302}
                    height={type === 'vertical' ? 190 : 340}
                  />
                )
              ) : (
                <div
                  className={cn(
                    'flex items-center justify-center bg-gray-100 w-[302px] max-w-full ',
                    {
                      'aspect-[275/190]': type === 'vertical',
                      'aspect-[302/340]': type !== 'vertical',
                    },
                  )}
                >
                  <h3 className="text-22px text-center font-semibold text-wrap ">
                    Нет фотографий
                  </h3>
                </div>
              )}
            </div>
            <Fragment>
              <div className="flex absolute top-0 left-0 font-sans font-medium leading-5">
                {product.is_new ? (
                  <p className="bg-neon_green py-0.5 px-2">NEW</p>
                ) : null}
                {product.effective_discount &&
                product.effective_discount > 0 &&
                !cartLayout ? (
                  <p className="bg-orange text-white py-0.5 px-2">
                    {product.effective_discount}%
                  </p>
                ) : null}
                {product.is_hit ? (
                  <p className="bg-gold text-black py-0.5 px-2">HIT</p>
                ) : null}
              </div>
            </Fragment>
            {isFavorite ? (
              <Button
                isIconOnly
                className="absolute top-0 right-0 m-2 cursor-pointer"
              >
                <FavoriteDarkIcon onClick={handleFavoriteClick} color={''} />
              </Button>
            ) : (
              <Button
                isIconOnly
                className="absolute top-0 right-0 m-2 cursor-pointer"
              >
                <HeartIcon
                  color={'var(--grey)'}
                  isActive={isFavorite}
                  onClick={handleFavoriteClick}
                />
              </Button>
            )}
            {cartItem ? (
              <div className="absolute bottom-0 right-0 m-2 flex items-center space-x-2 bg-[#1AD344]">
                <Link href="/cart" className="flex items-center space-x-2">
                  <span className="text-white bg-green-500 rounded-md px-2 py-1 text-sm font-bold">
                    В корзине
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="green"
                    viewBox="0 0 32 32"
                    strokeWidth={1}
                    stroke="white"
                    className="w-8 h-8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M23.3851 11.1451C23.3692 11.024 23.3096 10.913 23.2175 10.8328C23.1254 10.7527 23.0072 10.709 22.8851 10.7101H20.1301V9.71008C20.1301 8.61473 19.695 7.56425 18.9205 6.78973C18.1459 6.0152 17.0955 5.58008 16.0001 5.58008C14.9048 5.58008 13.8543 6.0152 13.0798 6.78973C12.3052 7.56425 11.8701 8.61473 11.8701 9.71008V10.7101H9.11011C8.98804 10.709 8.8698 10.7527 8.77769 10.8328C8.68559 10.913 8.62598 11.024 8.61011 11.1451L6.75512 25.2151C6.74568 25.288 6.75243 25.3621 6.7749 25.4321C6.79737 25.5021 6.835 25.5663 6.88512 25.6201C7.09512 25.8451 7.32511 26.0751 7.57511 26.3001C7.66681 26.3834 7.7862 26.4298 7.91012 26.4301H24.0901C24.214 26.4298 24.3334 26.3834 24.4251 26.3001C24.6701 26.0751 24.9251 25.8451 25.1151 25.6201C25.1652 25.5663 25.2029 25.5021 25.2253 25.4321C25.2478 25.3621 25.2546 25.288 25.2451 25.2151L23.3851 11.1451ZM12.8851 9.70008C12.8851 8.86995 13.2149 8.07382 13.8019 7.48683C14.3889 6.89985 15.185 6.57008 16.0151 6.57008C16.8452 6.57008 17.6414 6.89985 18.2284 7.48683C18.8153 8.07382 19.1451 8.86995 19.1451 9.70008V10.7001H12.8701L12.8851 9.70008ZM23.8851 25.4301H8.10511L7.77512 25.1101L9.54512 11.7101H22.4501L24.2201 25.1101L23.8851 25.4301Z"
                    />
                  </svg>
                </Link>
              </div>
            ) : (
              <Button
                className={cn(
                  'absolute bottom-0 right-0 mb-2 mr-2 w-10 h-10 hidden group-hover:flex justify-center items-center bg-primary rounded-full',
                  {
                    flex: !isHoverable,
                    'animate-pulse': addToCartStatus === 'pending',
                  },
                )}
                isIconOnly
                onClick={handleAddToCartClick}
              >
                {addToCartStatus === 'pending' ? (
                  <LoaderIcon className="animate-spin" color="white" />
                ) : (
                  <PlusIcon color="white" />
                )}
              </Button>
            )}
          </div>
          <Link
            href={`/product/${product.id}`}
            className="cursor-pointer realtive flex flex-col flex-1"
          >
            {product.category.name && (
              <p className="text-18px font-medium mb-1 group-hover:text-primary hover:transition duration-275 ease-in-out">
                {capitalize(product.category.name)}
              </p>
            )}
            <h3 className="text-18px font-bold mb-3.5 group-hover:text-primary hover:transition duration-275 ease-in-out line-clamp-3">
              {product.name}
            </h3>
            <div className="flex items-center mt-auto mb-2">
              <StarRating rating={product.average_rating} />
              <div className="ml-3 leading-4 font-semi-bold group-hover:text-primary hover:transition duration-275 ease-in-out">
                ({product.reviews?.length} отз.)
              </div>
            </div>
            <div className="flex">
              {product.effective_discount ? (
                <p className="mr-3 text-grey line-through text-18px group-hover:text-primary hover:transition duration-275 ease-in-out">
                  {old_price.toLocaleString('ru-RU')} ₸
                </p>
              ) : null}
              <p className="text-black text-18px font-semi-bold group-hover:text-primary hover:transition duration-275 ease-in-out">
                {product.sale_price?.toLocaleString('ru-RU')} ₸
              </p>
            </div>
            {product.effective_discount && product.effective_discount > 0 ? (
              <p className="text-16px text-green mt-2">
                {product.effective_discount}% экономия
              </p>
            ) : null}
          </Link>
        </div>
      </div>
    </>
  )
}
