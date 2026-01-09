'use client'
import Slider, { Settings } from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { FC } from 'react'
import styles from '@/app/ui/home.module.css'
import Image from 'next/image'
import { Slide } from '@/services/slides'
import Button from '@/components/shared/Button'
import Link from 'next/link'

interface SlideProps {
  slides: Slide[]
  className?: string
}

const HeroCarousel: FC<SlideProps> = ({ slides, className }) => {
  const settings: Settings = {
    dots: true,
    fade: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    waitForAnimate: true,
    arrows: false,
    dotsClass: `slick-dots ${styles.dots}`,
    autoplay: true,
    autoplaySpeed: 8000,
    pauseOnHover: false,
    cssEase: 'linear',
  }

  return (
    <Slider
      {...settings}
      className={`${className} relative w-full aspect-video`}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className="w-full aspect-video relative bg-cover bg-center bg-gradient"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 z-0" />
          <Image
            unoptimized
            fill
            className={`${styles.custom} w-full h-full object-cover opacity-80`}
            src={slide.photo}
            alt={slide.title ? slide.title : 'wrapper'}
          />
          <div className="absolute z-10 w-full h-fit bottom-4 left-0 lg:top-1/2">
            <div className="px-2 spacep-y-4 text-white max-w-lg lg:max-w-screen-lg w-fit sm:ml-auto">
              <div className="font-semi-bold mb-2 md:mb-8 text-2xl lg:text-[3.75em] bg-blend-darken ">
                {slide.title ? slide.title : ''}
              </div>
              <p className="lg:text-[1.125em] font-medium mb-2">
                {slide.description ? slide.description : ''}
              </p>
              {slide.link && (
                <Link href={slide.link}>
                  <Button className="border-white" variant="outline">
                    {slide.button_text || 'Подробнее'}
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}
    </Slider>
  )
}

export default HeroCarousel
