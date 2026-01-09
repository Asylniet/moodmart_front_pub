'use client'
import { Product, Review, ReviewConfirmForm } from '@/core/type/product.type'
import React, { FC, useState } from 'react'
import SupportBlock from '../shared/SupportBlock'
import Button from '../shared/Button'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/AuthProvider'
import ReviewForm from '../shared/ReviewForm'
import { useAddReview } from '@/hooks/useAddReview'
import Link from 'next/link'
import { Tag } from '@/core/type/tag.type'
import { StarRating } from '../shared/StarRating'
import { ScrollShadow } from '@nextui-org/react'

interface ProductInfoProps {
  productName: string
  id: Product['id']
  description?: string
  usage?: string
  ingredients?: string
  reviews?: Review[]
  extraInfo?: string
  brand?: Tag
}

const ProductInfo: FC<ProductInfoProps> = ({
  productName,
  description,
  usage,
  ingredients,
  brand,
  reviews,
  extraInfo,
  id,
}) => {
  const [selectedTab, setSelectedTab] = useState<string | null>('description')
  const [newReviews, setNewReviews] = useState<Review[] | undefined>(reviews)

  const tabs = [
    {
      key: 'description',
      label: 'Описание',
      content: (
        <Description
          productName={productName}
          id={id}
          description={description}
        />
      ),
    },
    { key: 'usage', label: 'Применение', content: <Usage usage={usage} /> },
    { key: 'ingredients', label: 'Состав', content: ingredients },
    {
      key: 'brand',
      label: 'О бренде',
      content: brand && <BrandInfo brand={brand} />,
    },
    {
      key: 'reviews',
      label: `Отзывы (${newReviews?.length || 0})`,
      content: reviews && (
        <Reviews reviews={newReviews} setReviews={setNewReviews} itemId={id} />
      ),
    },
    {
      key: 'extraInfo',
      label: 'Дополнительная информация',
      content: extraInfo,
    },
  ]

  const handleTabClick = (key: string) => {
    setSelectedTab(key)
  }

  return (
    <div className="md:flex md:justify-center md:items-center mt-28">
      <div className="flex flex-col mx-4 lg:mx-auto lg:max-w-4xl lg:items-start">
        <ScrollShadow
          orientation="horizontal"
          hideScrollBar
          className="flex gap-x-6 h-8 overflow-x-auto lg:overflow-visible lg:justify-center px-1"
        >
          {tabs.map((tab) => (
            <div
              key={tab.key}
              className={`cursor-pointer flex-1 `}
              onClick={() => handleTabClick(tab.key)}
            >
              <span
                className={`border-transparent pb-2 hover:text-black whitespace-nowrap ${selectedTab === tab.key ? 'border-b-[2px] border-b-black text-black font-bold' : 'text-grey'}`}
              >
                {tab.label}
              </span>
            </div>
          ))}
        </ScrollShadow>
        <div className="mt-10 w-full overflow-x-hidden">
          <div
            className="flex overflow-x-hidden"
            style={{
              width: `${tabs.length * 100}%`,
              transform: `translateX(-${tabs.findIndex((tab) => tab.key === selectedTab) * (100 / tabs.length)}%)`,
              transition: 'transform 0.3s ease',
            }}
          >
            {tabs.map((tab) => (
              <div key={tab.key} style={{ width: `${100}%` }}>
                {tab.key === selectedTab && tab.content}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

interface DescriptionProps {
  productName: string
  id: Product['id']
  description?: string
}

const Description: FC<DescriptionProps> = ({
  productName,
  id,
  description,
}) => {
  return (
    <div className="flex-1 max-w-lg">
      <h2 className="text-xl font-bold">{productName}</h2>
      <p className="mt-4">Артикул: {id}</p>
      <p className="mt-4">{description}</p>
    </div>
  )
}

interface UsageProps {
  usage?: string
}

const Usage: FC<UsageProps> = ({ usage }) => {
  return (
    <div>
      {usage && <p className="text-lg">{usage}</p>}
      <SupportBlock
        className="mt-4 w-full lg:w-1/3"
        color="black"
        headingClassName="text-lg first-letter:capitalize"
      />
    </div>
  )
}

interface BrandInfoProps {
  brand: Tag
}

const BrandInfo: FC<BrandInfoProps> = ({ brand }) => {
  const router = useRouter()

  const handleButton = () => {
    router.push(`/brand/${brand.name.toLowerCase()}`)
  }

  return (
    <div>
      <h2>{brand.name}</h2>
      <p className="text-grey mt-3">{brand.name}</p>
      <Button
        className="pl-0 mt-3 text-sm"
        variant="transparent"
        onClick={handleButton}
      >
        Смотреть каталог бренда
      </Button>
      <SupportBlock
        className="mt-10 w-full lg:w-1/3"
        color="black"
        headingClassName="text-lg first-letter:capitalize"
      />
    </div>
  )
}

interface ReviewProps {
  reviews?: Review[]
  setReviews: React.Dispatch<React.SetStateAction<Review[] | undefined>>
  itemId: Product['id']
}

const INITIAL_SHOW_COUNT = 3

const Reviews: FC<ReviewProps> = ({ reviews, itemId, setReviews }) => {
  const [showMoreCount, setShowMoreCount] = useState(INITIAL_SHOW_COUNT)
  const { status: authStatus } = useAuth()
  const { mutate: addReview, status } = useAddReview()

  const handleFormSubmit = (newReview: ReviewConfirmForm) => {
    addReview(newReview, {
      onSuccess: (data) => {
        setReviews((prevReviews) => [...prevReviews!, data])
      },
    })
  }

  if (!reviews || reviews.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 p-8">
        <p className="text-lg text-gray-700">
          Будьте первым, кто оставит отзыв!
        </p>
        {authStatus === 'authenticated' ? (
          <ReviewForm
            isLoading={status === 'pending'}
            onSubmit={handleFormSubmit}
            productId={itemId}
          />
        ) : (
          <Button className="text-left">
            <Link href="/login">Войти и оставить отзыв</Link>
          </Button>
        )}
      </div>
    )
  }

  const handleShowMore = () => {
    setShowMoreCount(reviews.length)
  }

  const handleShowLess = () => {
    setShowMoreCount(Math.min(showMoreCount, INITIAL_SHOW_COUNT))
  }

  const handleData = (date: string) => {
    const data = new Date(date)
    return data.toLocaleString('ru-RU')
  }

  const displayedReviews = reviews.slice().reverse().slice(0, showMoreCount)

  return (
    <div className="flex flex-col gap-y-10">
      {displayedReviews.map((review, index) => (
        <div
          key={index}
          className="flex flex-col md:flex-row justify-between items-start md:items-center w-full"
        >
          <div className="flex flex-col gap-y-2 w-full md:w-1/3">
            <StarRating rating={review.rating} />
            <h5 className="font-bold text-lg">{review.author.first_name}</h5>
            <p className="text-lg text-grey">{handleData(review.date)}</p>
          </div>
          <div className="text-lg flex flex-col gap-y-1 w-full md:w-2/3">
            <div>
              <strong>Достоинства: </strong>
              {review.pros}
            </div>
            <div>
              <strong>Недостатки: </strong>
              {review.cons}
            </div>
            <div>
              <strong>Комментарий: </strong>
              {review.comment}
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-center">
        {reviews.length > showMoreCount ? (
          <Button className="text-left primary-hover" onClick={handleShowMore}>
            Показать еще ({reviews.length - showMoreCount})
          </Button>
        ) : showMoreCount > INITIAL_SHOW_COUNT ? (
          <Button className="text-left primary-hover" onClick={handleShowLess}>
            Показать меньше
          </Button>
        ) : null}
      </div>
      {authStatus === 'authenticated' ? (
        <ReviewForm
          isLoading={status === 'pending'}
          onSubmit={handleFormSubmit}
          productId={itemId}
        />
      ) : (
        <Button className="text-left">
          <Link href="/login">Войти и оставить отзыв</Link>
        </Button>
      )}
    </div>
  )
}

export default ProductInfo
