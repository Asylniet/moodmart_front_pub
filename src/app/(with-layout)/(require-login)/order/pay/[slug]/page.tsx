'use client'

import { useEffect, useState } from 'react'
import { useGetPayment } from '@/hooks/useGetPayment'
import useOrderStore from '@/store/order'
import { useAuth } from '@/providers/AuthProvider'
import { PaymentSuccess } from '@/components/widgets/PaymentStates'
import { PaymentFailure } from '@/components/widgets/PaymentStates'
import { useQueryClient } from '@tanstack/react-query'
import { useGetCart } from '@/hooks/useGetCart'

// Extend the window object to include 'cp'
declare global {
  interface Window {
    cp: any // Assuming `cp` is an object, replace `any` with the correct type if known
  }
}

export default function PayPage({ params }: { params: { slug: string } }) {
  const queryClient = useQueryClient()
  const PUBLIC_ID = process.env.NEXT_PUBLIC_PUBLIC_ID
  const { data: payment } = useGetPayment(Number(params.slug))
  const { user } = useAuth()
  const [paymentStatus, setPaymentStatus] = useState<
    'success' | 'fail' | 'new'
  >('new')

  // Get all necessary values from the store
  const {
    city,
    fullAddress,
    phoneNumber,
    email,
    firstName,
    lastName,
    comment,
    pickupPoint,
    deliveryMethod,
  } = useOrderStore()

  const { data: orderData } = useGetCart()

  let amountToPay: number | undefined = payment?.amount // Изначальная сумма

  if (deliveryMethod === 'Курьером') {
    amountToPay = payment?.amount
  } else if (
    orderData &&
    orderData.delivery_price !== undefined &&
    payment?.amount !== undefined
  ) {
    amountToPay = payment.amount - orderData.delivery_price
  }

  const handleRetry = () => {
    setPaymentStatus('new') // Reset the payment status to retry the payment
  }

  useEffect(() => {
    const handlePopState = () => {
      // Close the payment widget if the user tries to navigate back
      if (window.cp && window.cp.widget) {
        window.cp.widget.close() // Replace with actual method to close the widget
      }

      // Prevent user from navigating back
      history.pushState(null, document.title, window.location.href)
    }

    // Push an extra state to prevent back navigation
    history.pushState(null, document.title, window.location.href)

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('beforeunload', handlePopState)

    // Event listeners for custom payment status events
    const handlePaymentSuccess = () => {
      setPaymentStatus('success')
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    }
    const handlePaymentFail = () => {
      setPaymentStatus('fail')
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    }

    window.addEventListener('paymentSuccess', handlePaymentSuccess)
    window.addEventListener('paymentFail', handlePaymentFail)

    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('beforeunload', handlePopState)
      window.removeEventListener('paymentSuccess', handlePaymentSuccess)
      window.removeEventListener('paymentFail', handlePaymentFail)
    }
  }, [queryClient])

  useEffect(() => {
    // Only initialize the widget if payment status is 'new'
    if (payment?.status === 'new' && paymentStatus === 'new') {
      // Load jQuery
      const jqueryScript = document.createElement('script')
      jqueryScript.src = 'https://code.jquery.com/jquery-3.7.1.min.js'
      jqueryScript.crossOrigin = 'anonymous'
      jqueryScript.onload = () => {
        // Load CloudPayments widget script after jQuery is loaded
        const widgetScript = document.createElement('script')
        widgetScript.src = 'https://widget.tiptoppay.kz/bundles/widget.js'
        widgetScript.onload = () => {
          // Once both scripts are loaded, initialize the payment widget
          const paymentScript = document.createElement('script')
          paymentScript.innerHTML = `
            (function() {
              this.pay = function () {
                var widget = new tiptop.Widget();
                widget.pay('charge', 
                  { 
                    publicId: '${PUBLIC_ID}', // Public ID from your environment variables
                    description: 'moodmart.kz', // Payment description
                    amount: ${amountToPay}, // Payment amount
                    currency: 'KZT', // Currency
                    accountId: '${payment.account_id}', // Account ID
                    invoiceId: '${payment.invoice_id}', // Invoice ID
                    email: '${email}', // Payer's email from store
                    skin: "mini", // Widget design
                    autoClose: 5, // Auto-close widget after 5 seconds
                    data: {
                        city: '${city}', // Added from store
                        pickupPoint: '${pickupPoint}' // Added from store
                    },
                    payer: {
                        firstName: '${user?.first_name || firstName}', // First name from user or store
                        lastName: '${user?.last_name || lastName}', // Last name from user or store
                        middleName: null,
                        birth: null,
                        address: '${fullAddress}', // Full address from store
                        city: '${city}', // City from store
                        country: 'KZ',
                        phone: '${phoneNumber}', // Phone number from store
                        postcode: null,
                        comment: '${comment}' // Comment from store
                    }
                  },
                  {
                    onSuccess: function (options) {
                      // Dispatch custom event for payment success
                      window.dispatchEvent(new Event('paymentSuccess'));
                    },
                    onFail: function (reason, options) {
                      // Dispatch custom event for payment failure
                      window.dispatchEvent(new Event('paymentFail'));
                      console.log(reason, options);
                    },
                    onComplete: function (paymentResult, options) {
                      console.log('Payment complete', paymentResult, options);
                      // Assuming that the payment success is also handled in onComplete
                      window.dispatchEvent(new Event('paymentSuccess'));
                    }
                  }
                );
              };
              this.pay();
            })();
          `
          document.body.appendChild(paymentScript)
        }
        document.body.appendChild(widgetScript)
      }
      document.body.appendChild(jqueryScript)
    }
  }, [
    payment,
    PUBLIC_ID,
    city,
    fullAddress,
    phoneNumber,
    email,
    firstName,
    lastName,
    comment,
    pickupPoint,
    paymentStatus,
    amountToPay,
    user?.first_name,
    user?.last_name,
  ])

  if (paymentStatus === 'success') {
    return <PaymentSuccess />
  }

  if (paymentStatus === 'fail') {
    return <PaymentFailure onRetry={handleRetry} />
  }

  if (payment?.status !== 'new') {
    return (
      <div className="w-screen px-20 py-5 mb-20 mt-28">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-5 py-5">
          <div>
            <h2 className="text-3xl font-bold leading-tight mb-3">
              Во время оплаты произошла ошибка
            </h2>
            <p className="text-md lg:w-1/2">
              Возможно, вы уже оплатили данный заказ, поэтому мы не можем
              повторно списать деньги
            </p>
            <div className="grid gap-2 grid-cols-1 md:grid-cols-2 justify-start"></div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
