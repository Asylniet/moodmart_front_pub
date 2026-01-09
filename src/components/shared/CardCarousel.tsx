import React from 'react'
import Image from 'next/image'
import { PrevArrowIcon } from './icons/prevArrowIcon'
import { ArrowIcon } from './icons/arrowIcon'
import { Button, ScrollShadow } from '@nextui-org/react'
import useGiftStore from '@/store/GiftStore'

interface CardProps {
  images: string[]
  selectedIndex: number
  setSelectedIndex: (index: number) => void
}

const CardCarousel: React.FC<CardProps> = ({
  selectedIndex,
  setSelectedIndex,
  images,
}) => {
  const storeImage = useGiftStore((state) => state.image)

  const handlePrev = () => {
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    setSelectedIndex((selectedIndex + 1) % images.length)
  }

  return (
    <div className="flex flex-wrap justify-center items-center ">
      <div className="w-full max-w-lg mb-4 h-40 sm:h-56 md:h-64 lg:h-80 relative">
        <Image
          src={storeImage ? storeImage : images[selectedIndex]}
          alt="Selected card design"
          fill
          className="rounded-3xl object-cover"
        />
      </div>
      <div className="flex items-center space-x-1">
        {/* Кнопка назад для десктопа */}
        <div className="hidden md:block">
          <Button isIconOnly onClick={handlePrev} className="p-2">
            <PrevArrowIcon color="black" />
          </Button>
        </div>
        {/* Прокрутка с тенями для мобильных устройств */}
        <div className="block md:hidden">
          <ScrollShadow
            hideScrollBar
            orientation="horizontal"
            className="max-w-[320px] max-h-[300px] w-full h-full flex space-x-1 overflow-x-auto px-2"
          >
            {images.map((image, index) => (
              <div
                key={index}
                className={`relative cursor-pointer p-1 border rounded-lg min-w-40 ${
                  index === selectedIndex
                    ? 'border-black'
                    : 'border-transparent'
                }`}
                onClick={() => setSelectedIndex(index)}
                style={{ width: 140, height: 86 }}
              >
                <Image
                  src={image}
                  alt={`Card design ${index}`}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
            ))}
          </ScrollShadow>
        </div>
        {/* Прокрутка для десктопа */}
        <div className="hidden md:flex space-x-2 px-4 overflow-x-auto scrollbar-hide w-full max-w-xl">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative cursor-pointer p-1 border rounded-lg ${
                index === selectedIndex ? 'border-black' : 'border-transparent'
              }`}
              onClick={() => setSelectedIndex(index)}
              style={{ width: 140, height: 86 }}
            >
              <Image
                src={image}
                alt={`Card design ${index}`}
                fill
                className="rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
        {/* Кнопка вперед для десктопа */}
        <div className="hidden md:block">
          <Button isIconOnly onClick={handleNext} className="p-2">
            <ArrowIcon color="black" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CardCarousel
