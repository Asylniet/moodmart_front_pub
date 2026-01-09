'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import useGiftStore from '@/store/GiftStore'

const PaymentGiftPage: React.FC = () => {
  const image = useGiftStore((state) => state.image)
  const number = useGiftStore((state) => state.number)
  const selectedDate = useGiftStore((state) => state.date)
  const selectedTime = useGiftStore((state) => state.time)
  const timeType = useGiftStore((state) => state.timeType)
  const payment = useGiftStore((state) => state.payment)
  const formattedDate =
    selectedDate instanceof Date
      ? selectedDate.toLocaleDateString('ru-RU', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'Неправильная дата'
  const nowDate = new Date().toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div>
      <div>
        <p className="text-3xl font-bold mb-6">время отправки</p>
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/2 max-w-lg mb-4 mx-auto h-40 sm:h-56 md:h-64 lg:h-80 relative gap-8">
            <Image
              src={`${image ? image : '/images/gift_image_1.jpg'}`}
              alt="Gift Card"
              fill
              className="rounded-3xl object-cover"
            />
          </div>
          <div className="flex flex-col space-y-4 w-full sm:max-w-96 mx-auto">
            <div>
              <p className="text-lg font-bold">номер телефона</p>
              <p className="text-sm">{number ? number : 'не указали номер'}</p>
            </div>
            <div>
              <p className="text-lg font-bold">дата и время доставки</p>
              <p className="text-sm">
                сегодня, {!timeType ? formattedDate : nowDate}{' '}
                {!timeType ? selectedTime : ''}, сразу после покупки
              </p>
            </div>
            <div>
              <p className="text-lg font-bold">итого</p>
              <p className="text-2xl font-bold">{payment} ₸</p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center lg:justify-end">
        <Link href={`/gift`} className="w-full sm:w-1/2 lg:w-1/6">
          <Button className="my-4 w-full" arrow>
            Оплата
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default PaymentGiftPage
