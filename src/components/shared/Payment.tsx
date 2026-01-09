'use client'

import React, { useState } from 'react'
import CardRevealer from '@/components/widgets/CardRevealer'
import CardIcon from '@/components/shared/icons/cardIcon'
import Switch from '@/components/shared/Switch'
import useOrderStore from '@/store/order'
import { useAuth } from '@/providers/AuthProvider'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import Modal from 'react-modal'
import Image from 'next/image'
import qrUrl from '@/app/(with-layout)/(require-login)/order/kaspiQr.png'
import { orderAPI } from '@/services/order'
import { useGetOrder } from '@/hooks/useGetOrder'
import { getCartQueryOptions, useGetCart } from '@/hooks/useGetCart'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { LoaderIcon } from 'lucide-react'

const Payment: React.FC = () => {
  const {
    paymentMethod,
    setPaymentMethod,
    // useBonuses,
    // setUseBonuses,
    // useGiftCards,
    // setUseGiftCards,
    apartment,
    deliveryMethod,
    city,
    firstName,
    lastName,
    phoneNumber,
    email,
    pickupPoint,
    address,
    house,
    comment,
  } = useOrderStore()
  const [isPaymentCardOpen, setIsPaymentCardOpen] = useState(true)
  const isMobile = useMediaQuery('(max-width: 32rem)')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { data: cart } = useGetCart()
  const { data: payment, refetch: refetchOrder } = useGetOrder(cart?.id!)

  const queryClient = useQueryClient()

  const isFormValid = () => {
    const requiredFields = [
      city,
      deliveryMethod,
      paymentMethod,
      firstName,
      lastName,
      phoneNumber,
    ]

    // Проверяем обязательные поля для всех методов доставки
    const baseFieldsValid = requiredFields.every(
      (field) => field && field.trim() !== '',
    )

    // Дополнительная проверка в зависимости от метода доставки
    if (deliveryMethod === 'Самовывоз') {
      return baseFieldsValid && Boolean(pickupPoint)
    } else {
      return baseFieldsValid && Boolean(address && house)
    }
  }
  const [isPaymentSubmitted, setIsPaymentSubmitted] = useState(false)

  const { mutate, status } = useMutation({
    mutationKey: ['kaspiPayment'],
    mutationFn: orderAPI.check_kaspi,
  })

  const handlePaymentSubmit = () => {
    queryClient.invalidateQueries({
      queryKey: getCartQueryOptions().queryKey,
    })
    mutate(cart?.id!, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ['cart'],
        })
        queryClient.invalidateQueries({
          queryKey: ['profile'],
        })
        setIsPaymentSubmitted(true)
      },
    })
  }

  const formatNumber = (number: number | undefined) => {
    return new Intl.NumberFormat('ru-RU').format(number || 0)
  }
  const isProfileDetailsPage =
    window.location.pathname.startsWith('/profile/details')

  const addressString = `г. ${city}, ${address} ${house}, кв. ${apartment}, Коммент: ${comment}`

  const handlePaymentClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (paymentMethod === 'Оплата картой онлайн' && cart?.id) {
      e.preventDefault()

      try {
        await orderAPI.updateOrder(cart.id, {
          delivery_type: deliveryMethod === 'Курьером' ? 'delivery' : 'pickup',
          delivery_price:
            deliveryMethod === 'Курьером' ? cart.delivery_price : 0,
          payment_type: 'cloudpayments',
          delivery_address: addressString,
        })

        // После успешного обновления перенаправляем на страницу оплаты
        window.location.href = `/order/pay/${cart.id}`
      } catch (error) {
        console.error('Error updating order:', error)
        // Здесь можно добавить обработку ошибки, например показать уведомление
      }
    }

    if (paymentMethod === 'Оплата Kaspi') {
      e.preventDefault()
      try {
        // Обновляем заказ перед переходом на страницу оплаты
        await orderAPI.updateOrder(cart?.id!, {
          delivery_type: deliveryMethod === 'Курьером' ? 'delivery' : 'pickup',
          delivery_price:
            deliveryMethod === 'Курьером' ? cart?.delivery_price : 0,
          payment_type: 'kaspi',
          delivery_address: addressString,
        })
        // После успешного обновления перенаправляем на страницу оплаты
      } catch (error) {
        console.error('Error updating order:', error)
        // Здесь можно добавить обработку ошибки, например показать уведомление
      }
      await refetchOrder()
      // if (window.innerWidth <= 425) {
      //   window.location.href = 'https://pay.kaspi.kz/pay/mqqwu4rh'
      // } else {
      //   setIsModalOpen(true)
      // }
      setIsModalOpen(true)
    }
  }
  const formattedAmount = payment?.total_price
    ? new Intl.NumberFormat('ru-RU').format(payment.total_price)
    : '0'

  return (
    <>
      <CardRevealer
        title="Оплата"
        step="3/3"
        isOpen={isPaymentCardOpen}
        onClose={() => setIsPaymentCardOpen(false)}
        onOpen={() => setIsPaymentCardOpen(true)}
        text={
          <>
            <p>{paymentMethod}</p>
          </>
        }
      >
        <label className="block mb-2">Метод оплаты</label>
        <div className="flex items-center mb-4">
          <input
            type="radio"
            id="cardPaymentOnline"
            name="paymentMethod"
            value="Оплата картой онлайн"
            checked={paymentMethod === 'Оплата картой онлайн'}
            onChange={() => setPaymentMethod('Оплата картой онлайн')}
            className="hidden"
          />
          <label
            htmlFor="cardPaymentOnline"
            className="flex items-center cursor-pointer"
          >
            {' '}
            {/* Изменен htmlFor */}
            <span
              className={`w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 ${
                paymentMethod === 'Оплата картой онлайн'
                  ? 'bg-black'
                  : 'bg-white'
              }`}
            />
            <span className="flex items-center">
              <CardIcon />
              Оплата картой онлайн
            </span>
          </label>
        </div>

        <div className="flex items-center mb-4">
          <input
            type="radio"
            id="kaspiPayment"
            name="paymentMethod"
            value="Оплата Kaspi"
            checked={paymentMethod === 'Оплата Kaspi'}
            onChange={() => setPaymentMethod('Оплата Kaspi')}
            className="hidden"
          />
          <label
            htmlFor="kaspiPayment"
            className="flex items-center cursor-pointer"
          >
            {' '}
            {/* Изменен htmlFor */}
            <span
              className={`w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 ${
                paymentMethod === 'Оплата Kaspi' ? 'bg-black' : 'bg-white' // Исправлена опечатка
              }`}
            />
            <span className="flex items-center">
              <CardIcon />
              Оплата Kaspi
            </span>
          </label>
        </div>

        {/*  <div className="flex items-center justify-between mb-4">*/}
        {/*    <label className="block">Использовать бонусы</label>*/}
        {/*    <Switch checked={useBonuses} onCheckedChange={setUseBonuses} />*/}
        {/*  </div>*/}

        {/*  {useBonuses && (*/}
        {/*    <div className="mb-4">*/}
        {/*      <input*/}
        {/*        type="radio"*/}
        {/*        id="bonus"*/}
        {/*        name="bonusAmount"*/}
        {/*        value={user?.bonus}*/}
        {/*        className="hidden"*/}
        {/*        checked*/}
        {/*      />*/}
        {/*      <label*/}
        {/*        htmlFor="bonus10000"*/}
        {/*        className="flex items-center cursor-pointer"*/}
        {/*      >*/}
        {/*        <span className="w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 bg-black"></span>*/}
        {/*        Списать: <span> {formatNumber(user?.bonus)} </span> Б*/}
        {/*      </label>*/}
        {/*    </div>*/}
        {/*  )}*/}

        {/*  <div className="flex items-center justify-between mb-4">*/}
        {/*    <label className="block">Подарочные карты</label>*/}
        {/*    <Switch checked={useGiftCards} onCheckedChange={setUseGiftCards} />*/}
        {/*  </div>*/}

        {/*  {useGiftCards && (*/}
        {/*    <div className="mb-4">*/}
        {/*      <input*/}
        {/*        type="radio"*/}
        {/*        id="giftCard10000"*/}
        {/*        name="giftCardAmount"*/}
        {/*        value="10000"*/}
        {/*        className="hidden"*/}
        {/*        checked*/}
        {/*      />*/}
        {/*      /!*<label htmlFor='giftCard10000' className='flex items-center cursor-pointer mb-2'>*!/*/}
        {/*      /!*  <span className='w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 bg-black'></span>*!/*/}
        {/*      /!*  Списать: {formatNumber(10000)}*!/*/}
        {/*      /!*</label>*!/*/}
        {/*      <input*/}
        {/*        type="radio"*/}
        {/*        id="giftCard5000"*/}
        {/*        name="giftCardAmount"*/}
        {/*        value="5000"*/}
        {/*        className="hidden"*/}
        {/*      />*/}
        {/*      /!*<label htmlFor='giftCard5000' className='flex items-center cursor-pointer'>*!/*/}
        {/*      /!*  <span className='w-4 h-4 inline-block mr-2 rounded-full border border-gray-400 flex-shrink-0 bg-white'></span>*!/*/}
        {/*      /!*  Списать: {formatNumber(5000)}*!/*/}
        {/*      /!*</label>*!/*/}
        {/*    </div>*/}
        {/*  )}*/}
      </CardRevealer>
      {!isProfileDetailsPage && (
        <Link
          href={paymentMethod === 'Оплата картой онлайн' ? `#` : '#'}
          onClick={handlePaymentClick}
          passHref
        >
          <Button disabled={!isFormValid()} className="w-full mt-4">
            Перейти к оплате
          </Button>
        </Link>
      )}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg max-w-md w-full"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        <div className="flex flex-col items-center">
          {!isPaymentSubmitted ? (
            <>
              <h3 className="text-lg font-semibold mb-4">
                Оплата через Kaspi QR
              </h3>
              <div className="w-full mb-4 text-center">
                <div className="text-sm text-gray-600 mb-1">
                  Сумма к оплате:
                </div>
                <div className="text-2xl font-bold ">{formattedAmount} ₸</div>
              </div>
              {isMobile ? (
                <a
                  href="kaspikz://pay.kaspi.kz/pay/mqqwu4rh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-red-500 rounded hover:bg-red-600 text-white transition-colors mb-4"
                >
                  Перейти в Kaspi
                </a>
              ) : (
                <Image src={qrUrl} alt="Kaspi QR" width={200} height={200} />
              )}
              <p className="text-center mb-4">
                После оплаты вернитесь в эту вкладку и подтвердите оплату
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                >
                  Закрыть
                </button>
                <button
                  onClick={handlePaymentSubmit}
                  className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                >
                  {status === 'pending' ? (
                    <LoaderIcon className="animate-spin" color="white" />
                  ) : (
                    'Я оплатил'
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-4">
                  Спасибо за оплату!
                </h3>
                <p className="mb-4">
                  Мы с менеджерами обязательно проверим вашу оплату и
                  обязательно свяжемся.
                </p>
                <Link href="/profile">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                  >
                    Закрыть
                  </button>
                </Link>
              </div>
            </>
          )}
        </div>
      </Modal>
    </>
  )
}

export default Payment
