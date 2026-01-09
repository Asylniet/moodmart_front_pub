import React, { useState } from 'react'
import { Product ,ReviewConfirmForm} from '@/core/type/product.type'
import { StarRating } from './StarRating'
import { useGetProfile } from '@/hooks/useGetProfile'
import Button from '../shared/Button'
import Link from 'next/link'

interface ReviewFormProps {
  onSubmit: (review: ReviewConfirmForm) => void
  productId: Product['id']
  isLoading?: boolean
}

// Форма для отправки отзыва
const ReviewForm: React.FC<ReviewFormProps> = ({
  onSubmit,
  productId,
  isLoading,
}) => {
  const { data: profile } = useGetProfile(true)
  const [rating, setRating] = useState(1)
  const [pros, setPros] = useState('')
  const [cons, setCons] = useState('')
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) {
      setError('Комментарий не может быть пустым')
      return
    }
    if (!profile) {
      setError('Необходимо авторизоваться для отправки отзыва')
      return
    }
    setError('')

    const author = profile.id
    
    const newReview: ReviewConfirmForm = {
      rating,
      author,
      pros,
      cons,
      comment,
      date: new Date().toISOString(),
      item: productId,
    }
    onSubmit(newReview)
  }

  const handleInputChange = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    value: string,
    maxLength: number,
  ) => {
    if (value.length > maxLength) {
      setError(`Максимальная длина ${maxLength} символов`)
    } else {
      setter(value)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-y-4 w-full max-w-4xl mx-auto"
    >
      <div>
        <label className="block font-medium text-gray-700">Рейтинг</label>
        <StarRating rating={rating} onRatingChange={setRating} />
      </div>
      {profile && (
        <div className="my-2">
          <p className="text-gray-600">
            <span>Пользователь: </span>
            {!profile.first_name && !profile.first_name ? (
              <div className="inline-flex items-center gap-2">
                <span> Ваше имя не указано</span>
                <Link href="/profile?tab=profile">
                  <Button variant="ghost" size="small">
                    Добавить
                  </Button>
                </Link>
              </div>
            ) : (
              <span>
                {profile.first_name} {profile.last_name}
              </span>
            )}
          </p>
        </div>
      )}
      <div className="mb-4">
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="pros"
        >
          Достоинства
        </label>
        <textarea
          id="pros"
          value={pros}
          onChange={(e) => handleInputChange(setPros, e.target.value, 200)}
          placeholder="Достоинства"
          className="border p-2 w-full mt-1 min-h-14"
          maxLength={200}
        />
        {error && <p className="text-red-500">{error}</p>}
      </div>
      <div className="mb-4">
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="cons"
        >
          Недостатки
        </label>
        <textarea
          id="cons"
          value={cons}
          onChange={(e) => handleInputChange(setCons, e.target.value, 200)}
          placeholder="Недостатки"
          className="border p-2 w-full mt-1 min-h-14"
          maxLength={200}
        />
        {error && <p className="text-red-500">{error}</p>}
      </div>
      <div className="mb-4">
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="comment"
        >
          Комментарий
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => handleInputChange(setComment, e.target.value, 300)}
          placeholder="Комментарий"
          className="border p-2 w-full mt-1 min-h-14"
          maxLength={300}
        />
        {error && <p className="text-red-500">{error}</p>}
      </div>

      <Button
        isLoading={isLoading}
        disabled={!comment}
        type="submit"
        className="max-w-48 w-full justify-center"
      >
        Отправить
      </Button>
    </form>
  )
}

export default ReviewForm
