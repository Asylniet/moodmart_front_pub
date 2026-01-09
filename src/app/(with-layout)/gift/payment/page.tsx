import { Suspense } from 'react'
import PaymentPage from '@/app/(with-layout)/gift/payment/paymentPage'

export default function PagePayment() {
  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <PaymentPage />
    </Suspense>
  )
}
