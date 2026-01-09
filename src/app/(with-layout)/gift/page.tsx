'use client'

import CardCarousel from '@/components/shared/CardCarousel'
import React, { useEffect } from 'react'
import Link from 'next/link'
import { cardImages } from '@/utils/cardImages'
import Button from '@/components/shared/Button'
import useGiftStore from '@/store/GiftStore'

const GiftPage: React.FC = () => {
  const selectedIndex = useGiftStore(state => state.selectedIndex)
  const image = useGiftStore(state => state.image)
  const setImage = useGiftStore(state => state.setImage)
  const setSelectedIndex = useGiftStore(state => state.setSelectedIndex)

  useEffect(() => {
    setImage(cardImages[selectedIndex])
  }, [selectedIndex, setImage])

  return (
    <div>
      <div>
        <p className="text-3xl font-bold mb-6 ">выберите дизайн карты</p>
        <CardCarousel
          images={cardImages}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
        />
      </div>
      <div className="w-full flex justify-center lg:justify-end">
        <Link
          href={`/gift/nominal/`}
          className="w-full sm:w-1/2 lg:w-1/6"
        >
          <Button className="my-4 w-full">Далее →</Button>
        </Link>
      </div>
    </div>
  )
}

export default GiftPage
