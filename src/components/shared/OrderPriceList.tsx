'use client'

import React, { useState } from 'react'
import useOrderStore from '@/store/order'
import { useGetCart } from '@/hooks/useGetCart'
import { useGetOrder } from '@/hooks/useGetOrder'
import { Order } from '@/core/type/order.type'

type OrderPriceListProps = {
  order: Order
}

const OrderPriceList: React.FC<OrderPriceListProps> = ({ order }) => {
  const { deliveryMethod } = useOrderStore()
  const { data } = useGetCart()
  const { data: payment } = useGetOrder(data && data.id ? data.id : 0)
  const [promocode, setPromocode] = useState<string>('')
  const [isPromocodeActivated, setIsPromocodeActivated] =
    useState<boolean>(false)
  const [isWrong, setIsWrong] = useState<boolean>(false)

  const totalItems =
    order?.carts?.reduce((total, product) => total + product.quantity, 0) || 0
  const totalPrice =
    order?.carts?.reduce(
      (total, product) =>
        total + product.item_details.sale_price! * product.quantity,
      0,
    ) || 0
  const totalDiscount =
    order?.carts.reduce(
      (total, product) =>
        total +
        (product.item_details?.effective_discount
          ? total + product.quantity
          : 0),
      0,
    ) || 0
  const deliveryPrice = payment?.delivery_price ? payment.delivery_price : 0
  const bonus = payment?.bonus_price ? payment.bonus_price : 0
  var finalAmount
  if (deliveryMethod === 'Курьером') {
    finalAmount = totalPrice - totalDiscount - bonus + deliveryPrice
  } else {
    finalAmount = totalPrice - totalDiscount - bonus
  }

  const handlePromocodeCheck = () => {
    if (promocode === 'SAKE') {
      setIsPromocodeActivated(true)
      setIsWrong(false)
    } else {
      setIsWrong(true)
      setPromocode('')
    }
  }

  return (
    <div className="border bg-white py-8 px-5 mb-3">
      <div className="flex items-center justify-between font-bold text-[24px]">
        <p>Итог</p>
        <p>{finalAmount.toLocaleString('ru-RU')} ₸</p>
      </div>
      <hr className="my-6" />
      <div className="text-m font-medium">
        <div className="flex justify-between py-2">
          <p>Товары, {totalItems} шт</p>
          <p className="font-bold">{totalPrice.toLocaleString('ru-RU')} ₸</p>
        </div>
        <div className="flex justify-between py-2">
          <p>Доставка</p>
          {deliveryMethod === 'Курьером' ? (
            <p className="font-bold text-end">С вами свяжется менеджер</p>
          ) : (
            <p className="font-bold">0 ₸</p>
          )}
        </div>
        <div className="flex justify-between py-2">
          <p>Скидка</p>
          <p className="font-bold">
            {' '}
            {totalDiscount.toLocaleString('ru-RU')} ₸
          </p>
        </div>
        <div className="flex justify-between py-2">
          <p>Бонусы</p>
          <p className="font-bold"> {bonus.toLocaleString('ru-RU')} ₸</p>
        </div>
        {/* <hr className="my-2" />
        <div className="flex justify-between py-2 relative">
          {isPromocodeActivated ? (
            <div className="flex items-center">
              <CheckIcon color="black" />
              <p className="w-full py-2 pl-2 pr-10 text-m">
                Промокод активирован
              </p>
            </div>
          ) : (
            <>
              <input
                onChange={(e) => {
                  setPromocode(e.target.value)
                  setIsWrong(false)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handlePromocodeCheck()
                }}
                className="dashed-border-cart border-black placeholder:text-dark_grey w-full py-2 pl-4 pr-10 text-m focus:outline-none"
                type="text"
                placeholder="Введите промокод"
                value={promocode}
              />

              <ArrowIcon
                onClick={handlePromocodeCheck}
                color="black"
                className="cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2"
              />
            </>
          )}
        </div>
        {isWrong ? <p className="text-xs">Неверный промокод</p> : null} */}
      </div>
    </div>
  )
}

export default OrderPriceList
