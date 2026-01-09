'use client'
import CategoryCard from '@/components/shared/CategoryCard'
import Slider from 'react-slick'
import React from 'react'
import { Category } from '@/core/type/category.type'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

type CatalogSliderProps = {
  categories: Category[]
}

export const CatalogSlider: React.FC<CatalogSliderProps> = ({ categories }) => {
  const settings = {
    arrows: false,
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    responsive: [
      {
        breakpoint: 1460,
        settings: {
          slidesToShow: 3.6,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 1360,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1144,
        settings: {
          slidesToShow: 2.6,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2.2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 880,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 806,
        settings: {
          slidesToShow: 1.6,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 1.4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 620,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  return (
    <Slider className="mt-8 mb-16 flex" {...settings}>
      {categories.map((category, index) => (
        <CategoryCard
          key={index}
          image="/images/clinique.svg"
          title={category.name}
          quantity={category.items_count}
        />
      ))}
    </Slider>
  )
}
