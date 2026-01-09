'use client'
import React, { ReactNode, useRef, useState, useEffect } from 'react'
import Slider, { Settings } from 'react-slick'
import { ArrowIcon } from '../shared/icons/arrowIcon'
import { PrevArrowIcon } from '../shared/icons/prevArrowIcon'
import { Button } from '@nextui-org/react'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

interface CarouselProps {
  children: ReactNode
  title?: string
  slidesToShow: number
  className?: string
}

const Carousel: React.FC<CarouselProps> = ({
  title,
  slidesToShow,
  className,
  children,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [windowWidth, setWindowWidth] = useState<number>(0)
  const slider = useRef<Slider>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    setWindowWidth(window.innerWidth)
  }, [])

  const childCount = React.Children.count(children)

  const settings: Settings = {
    arrows: false,
    dots: false,
    infinite: false,
    speed: 500,
    swipe: false,
    // slidesToShow: Math.max(Math.min(slidesToShow, childCount), 1), // Упрощённая логика
    // slidesToScroll: Math.max(Math.min(slidesToShow, childCount), 1),
    slidesToShow: 1, // Для очень маленьких экранов показывать 1 слайд
    slidesToScroll: 1,
    centerMode: false,
    responsive: [
      {
        breakpoint: 3200,
        settings: {
          slidesToShow: Math.min(6, childCount), // Не больше 6 слайдов
          slidesToScroll: Math.min(6, childCount),
        },
      },
      {
        breakpoint: 1975,
        settings: {
          slidesToShow: Math.min(5, childCount), // Не больше 5 слайдов
          slidesToScroll: Math.min(5, childCount),
        },
      },
      {
        breakpoint: 1555,
        settings: {
          slidesToShow: Math.min(4, childCount), // Не больше 4 слайдов
          slidesToScroll: Math.min(4, childCount),
        },
      },
      {
        breakpoint: 1145,
        settings: {
          slidesToShow: Math.max(Math.min(slidesToShow - 1, childCount), 1), // Адаптация для среднего экрана
          slidesToScroll: Math.max(Math.min(slidesToShow - 1, childCount), 1),
        },
      },
      {
        breakpoint: 685,
        settings: {
          slidesToShow: Math.max(Math.min(slidesToShow - 2, childCount), 1), // Адаптация для маленьких экранов
          slidesToScroll: Math.max(Math.min(slidesToShow - 2, childCount), 1),
        },
      },
    ],
    afterChange: (current: number) => {
      setCurrentSlide(current)
    },
  }

  const prevButtonDisabled = currentSlide === 0
  const nextButtonDisabled =
    currentSlide + slidesToShow >= React.Children.count(children)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className={className}>
      <div className={`flex items-center justify-between mb-4 md:mb-10`}>
        <h2 className="text-2xl lg:text-h2 font-bold">{title}</h2>
        <div>
          <Button
            isIconOnly
            onClick={() => !prevButtonDisabled && slider?.current?.slickPrev()}
            disabled={prevButtonDisabled}
          >
            <PrevArrowIcon
              size={24}
              color={prevButtonDisabled ? 'var(--grey)' : 'var(--black)'}
            />
          </Button>
          <Button
            isIconOnly
            className="ml-3"
            onClick={() => !nextButtonDisabled && slider?.current?.slickNext()}
            disabled={nextButtonDisabled}
          >
            <ArrowIcon
              size={24}
              color={nextButtonDisabled ? 'var(--grey)' : 'var(--black)'}
            />
          </Button>
        </div>
      </div>
      <Slider ref={slider} {...settings} className="w-[103%]">
        {React.Children.map(children, (child, index) => (
          <div key={index}>{child}</div>
        ))}
      </Slider>
    </div>
  )
}

export default Carousel
