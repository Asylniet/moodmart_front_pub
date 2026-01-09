import React from 'react'
import Image from 'next/image'
import { Promo } from '@/core/type/promo.type'

type PromoDetailPageProps = {
  promo: Promo
}

const PromoDetailPage: React.FC<PromoDetailPageProps> = ({ promo }) => {
  return (
    <div className="mt-4 w-[1280px]">
      <p className="text-sm text-gray-500 mb-2">
        главная / акции / {promo.title}
      </p>
      <div className="flex">
        {promo.photo ? (
          <Image
            src={promo.photo}
            alt={promo.title}
            width={598}
            height={518}
            className="object-cover rounded-lg"
          />
        ) : (
          <div className="w-[598px] h-[518px] bg-gray-100 flex items-center justify-center rounded-lg">
            <span className="text-gray-700">Нет фотографий</span>
          </div>
        )}
        <div className="ml-10">
          <h1 className="text-4xl font-bold mb-2">{promo.title}</h1>
          <p className="text-gray-500 mb-6">{promo.short_description}</p>
          <p className="text-18px">{promo.description}</p>
        </div>
      </div>
    </div>
  )
}

export default PromoDetailPage
