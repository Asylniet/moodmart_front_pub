import React from 'react'
import Image from 'next/image'
import Breadcrumb from '@/components/shared/Breadcrumb'
import { salesAPI } from '@/services/sales'
import Link from 'next/link'
import { productsAPI } from '@/services/product'
import ProductsInfiniteList from '@/components/widgets/ProductsInfiniteList'

const PromoDetail = async ({ params }: { params: { promoId: string } }) => {
  const promo = await salesAPI.getSale(params.promoId)
  const initialProducts = await productsAPI.getAllProducts({
    query: {
      sale_id: params.promoId,
    },
  })

  if (!promo) {
    return (
      <div className="mt-40 mb-16 mx-4 md:mx-20 font-sans">
        Промо-акция не найдена{', '}
        <Link href="/promos" className="underline">
          вернуться обратно
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full mt-20 md:mt-24 mb-8 md:mb-16 px-4 md:px-12 font-sans">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row mt-4 md:mt-10 w-full gap-10">
        <div className="relative w-full max-w-[500px] sm:h-auto aspect-square bg-gray-100 flex items-center justify-center">
          {promo.photo ? (
            <Image
              fill
              src={promo.photo}
              alt={promo.title}
              className="object-cover"
            />
          ) : (
            <span className="text-gray-700">Нет фотографий</span>
          )}
        </div>

        <div className="w-full sm:w-[541px] mt-4 sm:mt-0">
          <h2 className="text-3xl font-bold">{promo.title}</h2>
          <p className="text-sm mt-1">{promo.short_description}</p>
          <p className="text-base mt-8">{promo.description}</p>
        </div>
      </div>
      <ProductsInfiniteList showFilter={false} products={initialProducts} />
    </div>
  )
}

export default PromoDetail
