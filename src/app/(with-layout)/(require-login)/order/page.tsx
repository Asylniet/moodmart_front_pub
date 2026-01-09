'use client'
import React, { useEffect, useRef } from 'react'
import AddressAndDelivery from '@/components/shared/AddressAndDelivery'
import Recipient from '@/components/shared/Recipient'
import Payment from '@/components/shared/Payment'
import OrderSummary from '@/components/shared/OrderSummary'
import { useGetCart } from '@/hooks/useGetCart'
import { useMutation } from '@tanstack/react-query'
import { orderAPI } from '@/services/order'

const OrderPage: React.FC = () => {
  const isSent = useRef(false)
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.classList.add('bg-special_bg')
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.body.classList.remove('bg-special_bg')
      }
    }
  }, [])

  const { mutate } = useMutation({
    mutationKey: ['proceedToPayment'],
    mutationFn: orderAPI.proceedToPayment,
  })
  const { data, status } = useGetCart()

  useEffect(() => {
    if (!data || isSent.current) return

    mutate(data.id, {
      onSuccess: () => {
        isSent.current = true
      },
    })
  }, [mutate, data])

  if (status === 'pending') {
    return (
      <div className="w-full h-48 flex items-center justify-center">
        Загрузка...
      </div>
    )
  }

  return (
    <div className="mt-24 mb-16">
      <div className="container max-w-screen-xl mx-auto pt-2 pb-2 px-2 md:pt-4 md:pb-4 md:px-2 lg:px-6 xl:px-12">
        <div className="flex flex-wrap justify-between items-start gap-3">
          <div className="flex-1 space-y-3 min-w-72">
            <AddressAndDelivery />
            <Recipient />
            <Payment />
          </div>
          <div className="sticky top-24 right-0 flex-grow sm:flex-grow-0 min-w-72">
            <OrderSummary order={data!} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderPage
