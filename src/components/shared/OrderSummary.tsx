import React, { useState } from 'react'
import CardRevealer from '@/components/widgets/CardRevealer'
import OrderPriceList from './OrderPriceList'
import Image from 'next/image'
import { Order } from '@/core/type/order.type'

type OrderSummaryProps = {
  order: Order
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ order }) => {
  const [isCartCardOpen, setIsCartCardOpen] = useState(true)

  // if (isLoading) {
  //   return (
  //     <div className="w-full min-h-screen flex items-center justify-center">
  //       Загрузка...
  //     </div>
  //   )
  // }

  return (
    <div className="w-full text-black">
      <OrderPriceList order={order} />

      <CardRevealer
        step=""
        title="Ваш заказ"
        isOpen={isCartCardOpen}
        onClose={() => setIsCartCardOpen(false)}
        onOpen={() => setIsCartCardOpen(true)}
      >
        <div className="flex flex-col">
          {order?.carts.map((item) => (
            <div key={item.id} className="flex items-center justify-start py-4">
              <div className="relative min-w-16 h-16">
                {item.item_details.images &&
                item.item_details.images.length > 0 ? (
                  <Image
                    src={item.item_details.images[0].photo}
                    alt="Product"
                    width={32}
                    height={32}
                    className="w-16 h-16 object-cover"
                  />
                ) : (
                  <div className="w-full h-full text-xs bg-[#eeeeee] flex items-center justify-center">
                    Нет фото
                  </div>
                )}
              </div>
              <div className="text-xs ml-4 text-black overflow-x-hidden">
                <p className="truncate">{item.item_details.name}</p>
                <p className="font-bold">
                  {item.item_details.sale_price!.toLocaleString('ru-RU')} ₸ x{' '}
                  {item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardRevealer>
    </div>
  )
}

export default OrderSummary
