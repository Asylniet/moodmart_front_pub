import React from 'react'
import { ArrowIcon } from './icons/arrowIcon'
import { Order } from '@/core/type/order.type'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/components/shared/Button'

type ProfileOrderItemProps = {
  order: Order
}

const ProfileOrderItem: React.FC<ProfileOrderItemProps> = ({ order }) => {
  const MAX_PHOTOS_THRESHOLD = 2

  return (
    <>
      <div className="flex flex-wrap md:items-center gap-3 space-y-3 lg:space-y-0 justify-between min-h-[172px] border-b-[1px] mb-4 lg:mb-0">
        <div className="flex flex-col -order-last lg:-order-none">
          <p className="text-black font-bold text-lg md:text-2xl">
            {order.delivery_type === 'pickup'
              ? 'Самовывоз'
              : order.delivery_date
                ? new Date(order.delivery_date).toLocaleDateString('ru-RU')
                : 'Дата не указана'}
          </p>
          {order.transaction_id ? (
            <p className="text-[#919191] font-medium text-xs md:text-lg">{`#${order.transaction_id}`}</p>
          ) : null}
        </div>

        <div className="order-2 sm:-order-none w-full sm:w-fit">
          <Link href={`/profile/details/${order.id}`}>
            {order.status === 'completed' ? (
              <Button
                variant="unstyled"
                className="mb-4 lg:m-0 w-full bg-[#1AD344] text-white rounded-3xl h-10 px-3"
              >
                Оплачен
              </Button>
            ) : order.status === 'kaspi_checking' ? (
              <Button
                variant="unstyled"
                className="mb-4 lg:m-0 w-full bg-yellow-400 text-white rounded-3xl h-10 px-3"
              >
                На проверке
              </Button>
            ) : (
              <Button
                variant="unstyled"
                className="mb-4 lg:m-0 w-full bg-[#919191] text-white rounded-3xl h-10 px-3"
              >
                Заказ отменен
              </Button>
            )}
          </Link>
        </div>

        <div className="w-full md:w-[350px]">
          <div className="flex items-center justify-start gap-1 mx-auto max-w-[350px]">
            {order.carts.slice(0, MAX_PHOTOS_THRESHOLD).map((cart) => (
              <div key={cart.id} className="relative w-[106px] h-[120px]">
                {cart.item_details.images!.length > 0 ? (
                  <Image
                    fill
                    src={cart.item_details.images![0].photo}
                    alt="Product Image"
                    objectFit={'cover'}
                  />
                ) : (
                  <div className="w-[106px] h-[120px] text-lg bg-[#eeeeee] flex items-center justify-center">
                    Нет фото
                  </div>
                )}
              </div>
            ))}
            {order.carts.length > MAX_PHOTOS_THRESHOLD + 1 ? (
              <div className="w-[106px] h-[120px] font-bold text-2xl bg-[#eeeeee] flex items-center justify-center">
                +{order.carts.length - MAX_PHOTOS_THRESHOLD}
              </div>
            ) : order.carts[MAX_PHOTOS_THRESHOLD] &&
              order.carts[MAX_PHOTOS_THRESHOLD].item_details.images &&
              order.carts[MAX_PHOTOS_THRESHOLD].item_details.images.length >
                0 ? (
              <div className="relative w-[106px] h-[120px] overflow-hidden">
                <Image
                  fill
                  src={
                    order.carts[MAX_PHOTOS_THRESHOLD].item_details.images![0]
                      .photo
                  }
                  alt="Product Image"
                  style={{ objectFit: 'cover' }} // Убедитесь, что изображение заполняет контейнер корректно
                />
              </div>
            ) : (
              <div className="w-[106px] h-[120px] text-lg bg-[#eeeeee] flex items-center justify-center">
                Нет фото
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex flex-col min-w-[200px]">
          <p className="text-black font-bold text-xl w-[50px]">
            {order.carts.length} шт
          </p>
          <p className="text-[#919191] font-medium text-lg">сумма</p>
          <p className="text-black font-bold text-3xl">{`${order.total_price.toLocaleString('ru-RU')} ₸`}</p>
        </div>

        <Link
          href={`/profile/details/${order.id}`}
          className="flex items-center -order-1 sm:-order-none"
        >
          <p className="mr-2">Подробнее</p>
          <ArrowIcon size={16} color="black" />
        </Link>
      </div>
    </>
  )
}

export default ProfileOrderItem
