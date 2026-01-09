'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import InputMask from 'react-input-mask'
import useGiftStore from '@/store/GiftStore'

const RecipientGiftPage: React.FC = () => {
  const image = useGiftStore((state) => state.image)
  const selfType = useGiftStore((state) => state.selfType)
  const setSelfType = useGiftStore((state) => state.setSelfType)
  const setNumber = useGiftStore((state) => state.setNumber)
  const Number = useGiftStore((state) => state.number)
  const setFriendNumber = useGiftStore((state) => state.setFriendNumber)
  const friendNumber = useGiftStore((state) => state.friendNumber)
  const recipientName = useGiftStore((state) => state.recipientName)
  const setRecipientName = useGiftStore((state) => state.setRecipientName)
  const message = useGiftStore((state) => state.message)
  const setMessage = useGiftStore((state) => state.setMessage)
  const senderName = useGiftStore((state) => state.senderName)
  const setSenderName = useGiftStore((state) => state.setSenderName)

  return (
    <div>
      <div>
        <div>
          <p className="text-3xl font-bold mb-6">укажите кому карта</p>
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
              <div className="flex mb-4">
                <Button
                  variant={!selfType ? 'primary' : 'outline'}
                  className={`${!selfType ? 'font-bold' : 'font-normal'}`}
                  onClick={() => setSelfType(false)}
                >
                  себе
                </Button>
                <Button
                  variant={selfType ? 'primary' : 'outline'}
                  className={`${selfType ? 'font-bold' : 'font-normal'}`}
                  onClick={() => setSelfType(true)}
                >
                  другу
                </Button>
              </div>
              {!selfType ? (
                <div>
                  <label className="block text-sm">номер</label>
                  <InputMask
                    value={Number}
                    inputMode="numeric"
                    mask="+7 (999) 999-99-99"
                    className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none mb-1"
                    placeholder="+7 (700) 000 00 00"
                    onChange={(e) => setNumber(e.target.value)}
                  />
                  <p className="text-xs text-light_grey">
                    ссылка на подарочную карту придёт в SMS
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm">номер друга</label>
                    <InputMask
                      value={friendNumber}
                      inputMode="numeric"
                      mask="+7 (999) 999-99-99"
                      className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none mb-1"
                      placeholder="+7 (700) 000 00 00"
                      onChange={(e) => setFriendNumber(e.target.value)}
                    />
                    <p className="text-xs text-light_grey">
                      ссылка на подарочную карту придёт в SMS
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm">имя получателя</label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
                      placeholder="имя"
                    />
                  </div>
                  <div>
                    <label className="block text-sm">сообщение</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
                      rows={4}
                      placeholder="введите сообщение"
                    />
                    <p className="text-xs text-light_grey">0/400</p>
                  </div>
                  <div>
                    <label className="block text-sm">имя отправителя</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full border border-gray-300 py-2 px-4 text-base focus:outline-none"
                      placeholder="имя"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center lg:justify-end">
        <Link href={`/gift/time`} className="w-full sm:w-1/2 lg:w-1/6">
          <Button className="my-4 w-full" arrow>
            Далее
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default RecipientGiftPage
