'use client'
import React, { Fragment, useState } from 'react'
import Breadcrumb from '@/components/shared/Breadcrumb'
import PhotoCarousel from '@/components/widgets/PhotoCarousel'
import Button from '@/components/shared/Button'
import { StarRating } from '@/components/shared/StarRating'
import VolumePicker from '@/components/shared/VolumePicker'
import { HeartIcon } from '@/components/shared/icons/heartIcon'
import { FavoriteDarkIcon } from '@/components/shared/icons/favoriteDarkIcon'
import ShadesDropdown from '@/components/shared/ShadesDropdown'
import ProductInfo from '@/components/widgets/ProductInfo'
import Carousel from '@/components/widgets/Carousel'
import { ProductCard } from '@/components/widgets/ProductCard'
import { Product } from '@/core/type/product.type'
import { useViewedProducts } from '@/hooks/useViewedProducts'
import useFavoriteStore from '@/store/favorite'
import { useGetProducts } from '@/hooks/useGetProducts'
import { useAuth } from '@/providers/AuthProvider'
import { useCreateFavorite } from '@/hooks/useCreateFavorites'
import { useDeleteFavorite } from '@/hooks/useDeleteFavorites'
import { Tag } from '@/core/type/tag.type'
import { useCreateCart } from '@/hooks/useCreateCart'
import { useGetCart } from '@/hooks/useGetCart'
import StockNotificationDrawer from '@/components/widgets/StockNotificationDrawer'
import CartAlertModal from '@/components/widgets/CartAlertModal'
import CustomCarousel from '@/components/widgets/CustomCarousel'
import LoginAlertModal from '@/components/widgets/LoginAlertModal'
import { productsAPI } from '@/services/product'

type ProductIdPageProps = {
  product: Product
  brand?: Tag
  similarProducts?: Product[]
}

const ProductIdPage: React.FC<ProductIdPageProps> = ({
  product,
  brand,
  similarProducts,
}) => {
  const [showModal, setShowModal] = useState<{
    product: Product
    isAlreadyInCart: boolean
  } | null>(null)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const { addFavorite, removeFavorite, favorites } = useFavoriteStore()
  const viewedProducts: Product[] = useViewedProducts()
  const { isAuthenticated } = useAuth()
  const { data, status } = useGetCart(isAuthenticated)
  const { mutate: createCart } = useCreateCart()
  const { mutate: createFavorite } = useCreateFavorite()
  const { mutate: deleteFavorite } = useDeleteFavorite()

  const cartItem = data?.carts.find((item) => item.item === Number(product.id))

  const old_price =
    product && product.effective_discount
      ? Math.round(
          (product.sale_price! * 100) / (100 - product.effective_discount),
        )
      : 0

  const breadcrumbs = [
    {
      label: 'каталог',
      href: 'catalog',
    },
  ]

  if (product.category) {
    breadcrumbs.push({
      label: product.category.name,
      href: `catalog?category_id=${product.category.id}`,
    })
  }

  const toggleDrawer = () => {
    setIsDrawerOpen((prevState) => !prevState)
  }
  const handleAddToCartClick = () => {
    if (cartItem) {
      setShowModal({ product, isAlreadyInCart: true })
    } else {
      if (isAuthenticated) {
        createCart(product)
        setShowModal({ product, isAlreadyInCart: false })
      } else {
        setLoginModalOpen(true)
      }
    }
  }

  const isFavorite =
    Array.isArray(favorites) &&
    favorites.some((fav) => fav.item.id === product?.id)

  const handleFavoriteClick = () => {
    if (product) {
      if (isFavorite) {
        if (isAuthenticated) {
          deleteFavorite(product.id)
        } else {
          removeFavorite(product.id)
        }
      } else {
        if (isAuthenticated) {
          createFavorite({ item: product?.id })
        } else {
          addFavorite({ id: product.id, item: product })
        }
      }
    }
  }

  if (!product) {
    return (
      <div
        className="mt-20 mx-4 md:mx-[80.5px] mb-[60px]"
        suppressHydrationWarning={true}
      >
        <Breadcrumb />
        <div className="skeleton-loading h-5/6 animate-pulse mt-4 flex">
          <div className="h-96 w-1/2 bg-light_grey mr-12"></div>
          <div className="mt-6 w-1/2">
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
        </div>
      </div>
    )
  }

  const productImages = product.images
    ? product.images.filter((img) => !img.photo.endsWith('/'))
    : []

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
        className="mt-20 mx-4 md:mx-[80.5px] mb-[60px]"
        suppressHydrationWarning={true}
      >
        <Breadcrumb customBreadcrumbs={breadcrumbs} className="mt-[111px]" />
        <div className="mt-10 flex flex-wrap lg:flex-nowrap ">
          {productImages.length > 0 ? (
            <>
              <PhotoCarousel
                images={productImages}
                name={product.name}
                isHit={product.is_hit}
                isNew={product.is_new}
                discount={product.effective_discount}
                className="min-w-[50%] max-h-[660px] max-lg:hidden"
              />
              <CustomCarousel className="lg:hidden" images={productImages} />
            </>
          ) : (
            <h2 className="flex items-center justify-center text-4xl font-bold mx-20 w-[50%] h-[360px]">
              Нет фотографий товара
            </h2>
          )}
          <div className="lg:ml-[51px] ml-[10px]">
            <p className="text-18px mt-4">{product.category.name}</p>
            <h2 className="mt-5 font-bold text-24px">{product.name}</h2>
            <div className="flex items-center mt-5">
              <StarRating rating={product.average_rating} />
              <p className="ml-3">{product.average_rating}</p>
            </div>
            {product.quantity && (
              <Fragment>
                <VolumePicker product={product} />
                {product.shade && product.shade.length > 0 ? (
                  <ShadesDropdown className="mt-7" shades={product.shade} />
                ) : null}
              </Fragment>
            )}
            <div className={product.quantity ? '' : 'text-grey'}>
              <div className="flex mt-10">
                {product.effective_discount ? (
                  <p className="text-grey line-through text-18px mr-4">
                    {old_price.toLocaleString('ru-RU')} ₸
                  </p>
                ) : null}
                {product.effective_discount &&
                product.effective_discount > 0 ? (
                  <p className="text-18px">
                    {product.effective_discount}% экономия
                  </p>
                ) : null}
              </div>
              <h3 className="mt-3 mb-10 font-semibold text-[40px]">
                {product.sale_price?.toLocaleString('ru-Ru')}₸
              </h3>
            </div>
            {!product.quantity && (
              <h3 className="mb-4 font-bold text-[40px]">нет в наличии</h3>
            )}
            <div className="w-fit flex items-center border-[1px] border-black z-0 duration-300">
              {cartItem ? (
                <Button disabled variant="ghost" className="px-8 py-3 z-10">
                  Уже в корзине
                </Button>
              ) : (
                <Button
                  onClick={handleAddToCartClick}
                  variant="primary"
                  className="px-8 py-3 z-10"
                >
                  {!product.quantity
                    ? 'Узнать о поступлении'
                    : 'Добавить в корзину'}
                </Button>
              )}
              {isFavorite ? (
                <FavoriteDarkIcon
                  className="mx-2 cursor-pointer"
                  onClick={handleFavoriteClick}
                  color={''}
                />
              ) : (
                <HeartIcon
                  color="var(--grey)"
                  className="mx-2 cursor-pointer"
                  isActive={isFavorite}
                  onClick={handleFavoriteClick}
                />
              )}
            </div>
            {!product.quantity && (
              <Button className="pl-0 mt-5" variant="transparent" arrow>
                Наличие в магазине
              </Button>
            )}
          </div>
        </div>
        <ProductInfo
          productName={product.name}
          id={product.id}
          description={product.description}
          usage={product.usage}
          ingredients={product.ingredients}
          brand={brand}
          reviews={product.reviews}
          extraInfo={product.extra_info}
        />
        <Carousel
          title="Похожие товары"
          slidesToShow={4}
          className="mb-16 mt-[107px]"
        >
          {similarProducts &&
            similarProducts.map((product, index) => (
              <div key={index}>
                <ProductCard
                  product={product}
                  type="horizontal"
                  className="px-2"
                />
              </div>
            ))}
        </Carousel>
        {viewedProducts && viewedProducts.length > 0 && (
          <Carousel
            title="Вы недавно смотрели"
            slidesToShow={viewedProducts.length < 4 ? viewedProducts.length : 4}
            className="mb-16"
          >
            {viewedProducts.map((viewedProduct, index) => (
              <div key={index}>
                <ProductCard
                  product={viewedProduct}
                  type="horizontal"
                  className="px-2"
                />
              </div>
            ))}
          </Carousel>
        )}
        <StockNotificationDrawer
          isOpen={isDrawerOpen}
          toggleDrawer={toggleDrawer}
        />
      </div>
    </>
  )
}

export default ProductIdPage
