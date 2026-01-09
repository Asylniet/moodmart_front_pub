'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import DatePicker from '@/components/widgets/DatePicker'
import TimePicker from '@/components/widgets/TimePicker'
import useGiftStore from '@/store/GiftStore'

const TimeGiftPage: React.FC = () => {
  const image = useGiftStore((state) => state.image)
  const setTimeType = useGiftStore((state) => state.setTimeType)
  const timeType = useGiftStore((state) => state.timeType)
  const selectedDate = useGiftStore((state) => state.date)
  const setSelectedDate = useGiftStore((state) => state.setDate)
  const selectedTime = useGiftStore((state) => state.time)
  const setSelectedTime = useGiftStore((state) => state.setTime)
  const nowDate = new Date()
  const formattedDate = nowDate.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setSelectedDate(date)
    }
  }

  const handleTimeChange = (time: string) => {
    setSelectedTime(time)
  }

  return (
    <div>
      <div>
        <div>
          <p className="text-3xl font-bold mb-6">выберите время</p>
          <div className="flex flex-wrap">
            <div className="w-full lg:w-1/2 max-w-lg mb-4 mx-auto h-40 sm:h-56 md:h-64 lg:h-80 relative gap-8">
              <Image
                src={`${image ? image : '/images/gift_image_1.jpg'}`}
                alt="Gift Card"
                className="rounded-3xl object-cover"
                fill
              />
            </div>
            <div className="flex flex-col space-y-4 w-full sm:max-w-96 mx-auto">
              <div className="flex mb-4">
                <Button
                  variant={timeType ? 'primary' : 'outline'}
                  className={`${timeType ? 'font-bold' : ''}`}
                  onClick={() => setTimeType(true)}
                >
                  сейчас
                </Button>
                <Button
                  variant={!timeType ? 'primary' : 'outline'}
                  className={`${!timeType ? 'font-bold' : ''}`}
                  onClick={() => setTimeType(false)}
                >
                  выбрать время
                </Button>
              </div>
              <div>
                <p className="text-lg font-bold mb-2">отправим карту по SMS</p>
                {timeType ? (
                  <p className="text-sm text-gray-500">
                    сегодня, {formattedDate}, сразу после покупки
                  </p>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium">дата</label>
                      <DatePicker
                        selectedDate={selectedDate}
                        onSelectDate={handleDateChange}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium">время</label>
                      <TimePicker
                        selectedTime={selectedTime}
                        onSelectTime={handleTimeChange}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center lg:justify-end">
        <Link href={`/gift/payment`} className="w-full sm:w-1/2 lg:w-1/6">
          <Button
            className="my-4 w-full"
            arrow
            onClick={() => setSelectedDate(nowDate)}
          >
            Далее
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default TimeGiftPage
