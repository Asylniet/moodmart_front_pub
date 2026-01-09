'use client'
import { Product } from '@/core/type/product.type'
import React, { useState, useEffect } from 'react'
import Button from '../shared/Button'
import { ProductCard } from './ProductCard'
import Image from 'next/image'
import styles from '@/app/ui/BrandSection.module.css'
import Link from 'next/link'

interface BrandProps {
  brandName: string
  poster: string
  initialDirection: 'horizontal' | 'vertical'
  products: Product[]
  className?: string
  brandId: string
}

const BrandSection: React.FC<BrandProps> = ({
  brandName,
  poster,
  initialDirection,
  products,
  className,
  brandId,
}) => {
  const [direction, setDirection] = useState(initialDirection)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1025) {
        setDirection('horizontal')
      } else {
        setDirection(initialDirection)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [initialDirection])

  return (
    <div className={className}>
      <div className="flex mb-2 md:mb-10 justify-between items-center">
        <h2 className="text-2xl lg:text-h2 font-bold">{brandName}</h2>
        <Link href={`/catalog?brand=${brandName}&brandId=${brandId}`}>
          <Button variant="transparent" className="flex whitespace-nowrap px-0">
            Перейти к бренду
          </Button>
        </Link>
      </div>
      <div
        className={`grid lg:grid-cols-2 sm:grid-cols-1 justify-between w-full items-start gap-8 ${styles.brandSection}`}
      >
        {direction === 'horizontal' && (
          <Image
            unoptimized
            src={poster}
            alt={brandName}
            width={463}
            height={446}
          />
        )}
        <div
          className={`flex  ${direction === 'vertical' ? 'w-full flex-col ' : 'flex-row overflow-x-scroll'} ${styles.productsContainer}`}
        >
          {products.map((product, index) => (
            <ProductCard
              key={index}
              className={`${direction === 'horizontal' ? 'mr-2' : 'mb-6 flex justify-between'} ${styles.productCard} `}
              product={product}
              type={direction}
            />
          ))}
        </div>
        {direction === 'vertical' && (
          <Image
            unoptimized
            width={600}
            height={700}
            src={poster}
            alt={brandName}
          />
        )}
      </div>
    </div>
  )
}

export default BrandSection
