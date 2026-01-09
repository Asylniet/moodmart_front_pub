'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Button from '../shared/Button'
import { Order } from '@/core/type/order.type'

type CartSummaryProps = {
  cart: Order
}

const CartSummary: React.FC<CartSummaryProps> = ({ cart }) => {
  const [promocode, setPromocode] = useState('')
  const [showPromocode, setShowPromocode] = useState(false)

  // const bonusAmount = 10000

  const hasZeroQuantity = cart?.carts.some((item) => !item.quantity)

  const totalItems =
    cart?.carts.reduce((total, cartItem) => total + cartItem.quantity, 0) || 0
  const totalPrice =
    cart?.carts.reduce(
      (total, cartItem) =>
        total + cartItem.item_details.sale_price! * cartItem.quantity,
      0,
    ) || 0
  const totalDiscount =
    cart?.carts.reduce(
      (total, cartItem) =>
        total +
        (cartItem.item_details.effective_discount
          ? ((cartItem.item_details.sale_price! * 100) /
              (100 - cartItem.item_details.effective_discount) -
              cartItem.item_details.sale_price!) *
            cartItem.quantity
          : 0),
      0,
    ) || 0

  const finalAmount = totalPrice - totalDiscount

  const togglePromocode = () => setShowPromocode(!showPromocode)
  const handlePromocodeChange = (event: React.ChangeEvent<HTMLInputElement>) =>
    setPromocode(event.target.value)
  // const handleUseBonusesChange = () => {
  //   setUseBonuses(!useBonuses)
  //   setBonus(!useBonuses ? bonusAmount : 0) // Update bonus in the global state
  // }

  // useEffect(() => {
  //   if (useBonuses) {
  //     setBonus(bonusAmount)
  //   }
  // }, [useBonuses, setBonus])

  return (
    <div className="bg-gray-50 p-6 min-w-[315px]">
      <h2 className="mb-6 font-bold text-2xl">Сумма заказа</h2>
      <div className="mb-4">
        <span className="text-gray-600">стоимость продуктов</span>
        <span className="float-right font-semibold">
          {totalPrice.toLocaleString('ru-RU')} ₸
        </span>
      </div>
      <div className="mb-4">
        <span className="text-gray-600">скидка</span>
        <span className="float-right font-semibold">
          - {totalDiscount.toLocaleString('ru-RU')} ₸
        </span>
      </div>
      <div className="mb-4 font-bold text-xl">
        <span>итого</span>
        <span className="float-right">
          {finalAmount.toLocaleString('ru-RU')} ₸
        </span>
      </div>
      <p className="mb-6 text-gray-600 text-sm">без учета возможной доставки</p>
      <Link
        href={'/order'}
        className={
          hasZeroQuantity
            ? 'cursor-not-allowed opacity-50 pointer-events-none'
            : ''
        }
      >
        <Button
          disabled={hasZeroQuantity}
          variant="primary"
          className="mt-6 w-full justify-center"
        >
          Перейти к оформлению
        </Button>
      </Link>
      <div className="pt-4 border-t">
        <div
          className="flex justify-between items-center cursor-pointer"
          onClick={togglePromocode}
        >
          <p className="font-semibold">Промокоды</p>
          <span>{showPromocode ? '▾' : '▸'}</span>
        </div>
        {showPromocode && (
          <div className="mt-4">
            <div className="border-2 border-gray-300 mb-4 p-4 border-dashed">
              <input
                type="text"
                value={promocode}
                onChange={handlePromocodeChange}
                placeholder="Введите промокод"
                className="p-2 border-none w-full outline-none"
              />
              <Button variant="primary" className="mt-6 w-full justify-center">
                Применить
              </Button>
            </div>
            {/* <div className="flex items-center">
              <input
                type="checkbox"
                id="useBonuses"
                checked={useBonuses}
                onChange={handleUseBonusesChange}
                className="mr-2"
              />
              <label htmlFor="useBonuses">Использовать бонусы</label>
              {useBonuses && (
                <span className="ml-2">{bonusAmount.toLocaleString('ru-RU)} Б</span>
              )}
            </div> */}
          </div>
        )}
      </div>
    </div>
  )
}

export default CartSummary
