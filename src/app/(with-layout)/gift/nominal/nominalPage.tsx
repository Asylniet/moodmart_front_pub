'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import useGiftStore from '@/store/GiftStore'

const nominalValues = [5000, 10000, 15000, 20000, 25000, 50000, 100000] as const
const MAX_NOMINAL = 1000000

const NominalPage: React.FC = () => {
  const [error, setError] = useState('')
  const payment = useGiftStore((state) => state.payment)
  const setPayment = useGiftStore((state) => state.setPayment)
  const image = useGiftStore((state) => state.image)

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const _value = e.target.value.replace(/\s/g, '')
    if (!/^\d*$/.test(_value)) return

    const value = _value ? parseInt(_value) : null
    setError('')

    if (value && value > MAX_NOMINAL) {
      setError(
        `Номинал не может быть больше ${MAX_NOMINAL.toLocaleString('ru-RU')} ₸`,
      )
      return
    }

    setPayment(value ?? 10000)
  }

  const handleNominalClick = (value: number) => {
    setPayment(value)
    setError('')
  }

  return (
    <div>
      <p className="text-3xl font-bold mb-6">выберите номинал карты</p>
      <div className="flex flex-wrap gap-8">
        <div className="w-full max-w-lg mb-4 mx-auto h-40 sm:h-56 md:h-64 lg:h-80 relative">
          <Image
            src={`${image ? image : '/images/gift_image_1.jpg'}`}
            alt="Gift Card"
            fill
            className="rounded-3xl object-cover"
          />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 mx-auto ">
          {nominalValues.map((value, index) => (
            <Button
              key={index}
              variant="outline"
              className={`p-4 rounded-lg text-lg w-32 sm:w-40 h-16 ${payment === value ? 'border-black font-bold' : 'border-gray-300'}`}
              onClick={() => handleNominalClick(value)}
            >
              {`${value.toLocaleString('ru-Ru')} ₸ `}
            </Button>
          ))}
          <div className="relative">
            <input
              type="text"
              value={payment !== 10000 ? payment.toLocaleString('ru-RU') : ''}
              onChange={handleCustomInputChange}
              placeholder="другая сумма"
              className={`border p-4 rounded-lg text-lg w-32 sm:w-40 h-16 ${payment && payment !== 10000 ? 'border-black font-bold' : 'border-gray-300'} text-center pl-6 max-sm:p-0`}
            />
            {payment && payment !== 10000 && (
              <span className="absolute inset-y-0 max-sm:right-2 right-4 flex items-center text-lg">
                ₸
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-2xl font-bold">
        {payment.toLocaleString('ru-RU')} ₸
      </div>
      {error && <p className="text-red-500 text-center text-xs">{error}</p>}
      <div className="w-full flex justify-center lg:justify-end">
        <Link href={`/gift/recipient`} className="w-full sm:w-1/2 lg:w-1/6">
          <Button className="my-4 w-full" arrow>
            Далее
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default NominalPage
