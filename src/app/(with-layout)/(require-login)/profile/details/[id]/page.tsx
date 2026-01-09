'use client'

import React, { Suspense } from 'react'
import { PrevArrowIcon } from '@/components/shared/icons/prevArrowIcon'
import { DetailsIcon } from '@/components/shared/icons/detailsIcon'
import { VisaIcon } from '@/components/shared/icons/visaIcon'
import { AddressIcon } from '@/components/shared/icons/addressIcon'
import OrderSummary from '@/components/shared/OrderSummary'
import Link from 'next/link'
import Button from '@/components/shared/Button'
import { Order } from '@/core/type/order.type'
import { useGetOrder } from '@/hooks/useGetOrder'
import { useAuth } from '@/providers/AuthProvider'

type OrderDetailsProps = {
  order_id: Order['id']
}

const OrderDetails: React.FC<OrderDetailsProps> = ({ order_id }) => {
  const { user } = useAuth()
  const { data: order, status } = useGetOrder(order_id)

  if (!order || status === 'error') {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center gap-4">
        Произошла ошибка при загрузке данных о заказе
        <Link href="/profile">
          <Button>Назад в список заказов</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="mt-40 mb-16 mx-4 md:mx-20">
      <Link href="/profile" className="flex items-center mb-6">
        <Button variant="transparent">
          <PrevArrowIcon size={16} color="black" />
          Назад
        </Button>
      </Link>

      <div className="container mx-auto p-4">
        <p className="text-2xl text-black font-medium mb-4">
          Спасибо {user?.first_name}!
          <span className="text-sm text-primary font-normal ml-2">
            Заказ #{order_id}
          </span>
        </p>

        {order.status === 'completed' ? (
          <Button
            variant="unstyled"
            className="py-3 px-6 bg-[#1AD344] text-white rounded-3xl mb-4"
          >
            Оплачен
          </Button>
        ) : order.status === 'kaspi_checking' ? (
          <Button
            variant="unstyled"
            className="py-3 px-6 bg-yellow-400 text-white rounded-3xl mb-4"
          >
            На проверке
          </Button>
        ) : (
          <Button
            variant="unstyled"
            className="py-3 px-6 bg-[#919191] text-white rounded-3xl mb-4"
          >
            Заказ отменен
          </Button>
        )}

        <div className="flex flex-wrap justify-between items-start">
          <div className="w-full lg:w-[640px]">
            {/* Order Details */}
            <div className="mt-4 border-light_grey border font-medium">
              <div className="flex items-center py-3 px-4 bg-[#F4F4F4]">
                <DetailsIcon color="black" />
                <p className="text-base ml-2">Детали оплаты</p>
              </div>

              <div className="text-[14px]">
                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Способ оплаты</p>
                  {order.payment_type === 'kaspi' ? (
                    <p className="flex items-center w-1/2 justify-start font-sans">
                      Kaspi
                    </p>
                  ) : (
                    <p className="flex items-center w-1/2 justify-start font-sans">
                      <VisaIcon color="black" className="mr-2" />
                      Картой
                    </p>
                  )}
                </div>

                {order?.delivery_address && (
                  <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                    <p className="w-1/2">Вид заказа</p>
                    <p className="w-1/2 justify-start font-sans">Доставка</p>
                  </div>
                )}

                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Номер телефона</p>
                  <p className="w-1/2 justify-start font-sans">
                    {user?.phone_number}
                  </p>
                </div>

                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Сумма</p>
                  <p className="w-1/2 justify-start font-sans">
                    {order.total_price.toLocaleString('ru-RU')} ₸
                  </p>
                </div>

                {/*<div className="flex justify-between items-center py-3 px-4">*/}
                {/*  <p className="w-1/2">Дата</p>*/}
                {/*  <p className="w-1/2 justify-start font-sans">*/}
                {/*    {order.delivery_date*/}
                {/*      ? new Date(order.delivery_date).toLocaleString('ru-Ru')*/}
                {/*      : '-'}*/}
                {/*  </p>*/}
                {/*</div>*/}
              </div>
            </div>
            {/* Address */}
            <div className="mt-4 border-light_grey border font-medium">
              <div className="flex items-center py-3 px-4 bg-[#F4F4F4]">
                <AddressIcon color="black" />
                <p className="text-base ml-2">Детали доставки</p>
              </div>

              <div className="text-sm">
                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Адрес</p>
                  <p className="w-1/2 justify-start font-sans">
                    {order.delivery_address}
                  </p>
                </div>

                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Цена</p>
                  <p className="w-1/2 justify-start font-sans">
                    {order.delivery_price.toLocaleString('ru-RU')} ₸
                  </p>
                </div>

                <div className="flex justify-between items-center border-b-[1px] py-3 px-4">
                  <p className="w-1/2">Дата</p>
                  <p className="w-1/2 justify-start font-sans">
                    {order.delivery_date
                      ? new Date(order.delivery_date).toLocaleString('ru-Ru')
                      : '-'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 -order-1 lg:order-none">
            <OrderSummary order={order} />
          </div>
        </div>
      </div>
    </div>
  )
}

const DetailsWrapper = ({ params }: { params: { id: string } }) => {
  const order_id = params.id
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <OrderDetails order_id={+order_id} />
    </Suspense>
  )
}

export default DetailsWrapper
