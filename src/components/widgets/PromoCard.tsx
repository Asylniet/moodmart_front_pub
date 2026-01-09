import React from 'react'
import Timer from '../shared/Timer'
import { Promo } from '@/core/type/promo.type'
import Image from 'next/image'

interface PromoCardProps {
  promo: Promo
}

const calculateTimeDifferenceInSeconds = (
  startDate: Date,
  endDate: Date,
): number => {
  const differenceInMilliseconds = endDate.getTime() - startDate.getTime()
  return Math.floor(differenceInMilliseconds / 1000)
}

export const PromoCard: React.FC<PromoCardProps> = ({ promo }) => {
  const timeDifferenceInSeconds = calculateTimeDifferenceInSeconds(
    new Date(),
    new Date(promo.end_date),
  )

  return (
    <div className="w-[20rem] h-[17.5rem] sm:w-[25rem] sm:h-[20rem] md:w-[30rem] md:h-[25rem] lg:w-[37.5rem] lg:h-[32rem] relative">
      {promo.photo ? (
        <Image
          layout="fill"
          className="brightness-[60%] object-cover"
          src={promo.photo}
          alt={promo.title}
        />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
          <span className="text-gray-700">Нет фотографий</span>
        </div>
      )}
      <div className="text-white pt-4 sm:pt-6 md:pt-8 lg:pt-10 ml-4 sm:ml-6 absolute top-0 left-0">
        <h3 className="text-base sm:text-lg md:text-xl lg:text-h3 font-bold">
          {promo.title}
        </h3>
        <p className="text-sm sm:text-base md:text-lg lg:text-18px font-regular">
          {promo.short_description}
        </p>
      </div>
      <Timer
        className="absolute bottom-0 right-0 mb-4 sm:mb-6 mr-4 sm:mr-6"
        seconds={timeDifferenceInSeconds}
      />
    </div>
  )
}
