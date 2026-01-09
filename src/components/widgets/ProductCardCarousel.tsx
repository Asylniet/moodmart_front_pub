import Slider, { Settings, SwipeDirection } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Image from 'next/image'
import { cn } from '@/utils/cn'
import React from 'react'

// const settings: Settings = {
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 1,
//   slidesToScroll: 1,
//   arrows: false,
//   lazyLoad: 'ondemand',
//   dotsClass: 'slick-dots',
//   appendDots: (dots) => (
//     <div style={{ bottom: 2 }}>
//       <ul style={{ margin: '0px' }}> {dots} </ul>
//     </div>
//   ),
//   draggable: true,
// }

type ProductCardCarouselProps = {
  direction?: 'vertical' | 'horizontal'
  images: string[]
}

export const ProductCardCarousel: React.FC<ProductCardCarouselProps> = ({
  images,
  direction = 'horizontal',
}) => {
  const sliderRef = React.useRef<Slider>(null)
  const dotRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const [activeSlide, setActiveSlide] = React.useState(0)

  const settings: Settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    lazyLoad: 'anticipated',
    afterChange: (index) => setActiveSlide(index),
  }

  const hasMounted = React.useRef(false)

  React.useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }

    const el = dotRefs.current[activeSlide]
    el?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [activeSlide])

  return (
    <div className="w-full relative">
      <Slider ref={sliderRef} {...settings}>
        {images.map((image, i) => (
          <div
            key={`product-card-carousel-${image}-${i}`}
            className={cn({
              'aspect-[275/190]': direction === 'vertical',
              'aspect-[302/340]': direction !== 'vertical',
            })}
          >
            <Image
              src={image}
              alt={image}
              className="object-fit h-full w-auto max-w-full max-h-full mx-auto"
              width={direction === 'vertical' ? 275 : 302}
              height={direction === 'vertical' ? 190 : 340}
            />
          </div>
        ))}
      </Slider>

      {/* Scrollable, responsive dots container */}
      <div className="flex overflow-x-scroll whitespace-nowrap px-4 absolute left-1/2 -translate-x-1/2 bottom-2 max-w-full scrollbar-hidden">
        {images.map((_, i) => (
          <button
            key={i}
            ref={(el) => {
              dotRefs.current[i] = el
            }}
            onClick={() => sliderRef.current?.slickGoTo(i)}
            className="min-w-4 w-4 h-4 flex items-center justify-center"
          >
            <div
              className={cn(
                'w-1.5 h-1.5 rounded-full transition-all duration-300 border border-black',
                i === activeSlide ? 'bg-black' : 'bg-gray-200 opacity-50',
                (i < activeSlide - 5 || i > activeSlide + 5) && 'w-0.5 h-0.5',
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
