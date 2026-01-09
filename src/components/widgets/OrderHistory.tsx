import DropdownMenu from '@/components/shared/Dropdown'
import ProfileOrderItem from '@/components/shared/ProfileOrderItem'
import React from 'react'
import { Order } from '@/core/type/order.type'

const sortingOptions = [
  { label: 'сначала новые', value: 'by_date' },
  { label: 'сначала старые', value: 'by_date_old' },
  { label: 'сначала дешевые', value: 'by_price' },
] as const

type OrderHistoryProps = {
  orders: Order[]
}

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders }) => {
  const filteredOrders = orders.filter((ord)=>(ord.status!=='new'))
  return (
    <div>
      <div className="flex items-center justify-between mt-5 mb-4">
        <p className="text-lg">{filteredOrders.length} заказов</p>
        <DropdownMenu options={sortingOptions} />
      </div>

      {filteredOrders.map((ord) => (
        <ProfileOrderItem key={ord.id} order={ord} />
      ))}
    </div>
  )
}

export default OrderHistory
