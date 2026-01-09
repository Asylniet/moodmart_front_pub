'use client'

import React from 'react'

const OrderDetailsLoading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-screen">
      <p>Загрузка...</p>
      <p className="text-sm">Загрузка данных о заказе</p>
    </div>
  )
}

export default OrderDetailsLoading
