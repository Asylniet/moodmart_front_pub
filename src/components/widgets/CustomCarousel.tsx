'use client'

import { ProductImage } from '@/core/type/product.type'
import Image from 'next/image'
import { cn } from '@nextui-org/react'
import { FC, useRef, useState } from 'react'

type CustomCarouselProps = {
  className?: string
  images: ProductImage[]
}

const CustomCarousel: FC<CustomCarouselProps> = ({ className, images }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const slideNext = () => {
    setActiveIndex((val) => (val + 1) % images.length)
  }

  const slidePrev = () => {
    setActiveIndex((val) => (val - 1 + images.length) % images.length)
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const deltaX = touchStartX.current - touchEndX.current

    // threshold can be adjusted (e.g., 50px)
    if (deltaX > 50 && activeIndex < images.length - 1) {
      slideNext()
    } else if (deltaX < -50 && activeIndex > 0) {
      slidePrev()
    }

    touchStartX.current = 0
    touchEndX.current = 0
  }

  return (
    <div
      className={`relative w-[308px] h-[382px] overflow-hidden flex items-center mx-auto ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={`flex transition-transform duration-1000 ease-in-out`}
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {images.map((item, index) => (
          <div
            className="box-border min-w-full h-auto overflow-hidden object-cover"
            key={index}
          >
            <Image
              src={item.photo}
              height={360}
              width={360}
              className="w-full"
              alt={item.status}
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                className={cn(
                  'w-2 h-2 rounded-full border border-gray-500 transition-colors duration-300 ease-in-out',
                  {
                    'bg-black': activeIndex === index,
                    'bg-white': activeIndex !== index,
                  },
                )}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          <button
            disabled={activeIndex === images.length - 1}
            className="absolute right-1 bottom-2 p-2 disabled:opacity-50"
            onClick={slideNext}
          >
            {/* Right Arrow */}
            <svg width="32" height="32" viewBox="0 0 20 20" fill="black">
              <path d="M12.4314 4.16797L11.5406 5.05887L15.5049 9.02323H2.5V10.2832H15.5049L11.5406 14.2475L12.4314 15.1384L17.9167 9.65316L12.4314 4.16797Z" />
            </svg>
          </button>

          <button
            disabled={activeIndex === 0}
            className="absolute left-1 bottom-2 p-2 disabled:opacity-50"
            onClick={slidePrev}
          >
            {/* Left Arrow */}
            <svg width="32" height="32" viewBox="0 0 20 20" fill="black">
              <path d="M7.56857 4.16797L8.4594 5.05887L4.4951 9.02323H17.5V10.2832H4.4951L8.4594 14.2475L7.56857 15.1384L2.08334 9.65316L7.56857 4.16797Z" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}

export default CustomCarousel
