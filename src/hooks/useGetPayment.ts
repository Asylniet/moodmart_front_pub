import { paymentAPI } from '@/services/payment'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/providers/AuthProvider'

export const useGetPayment = (order_id: number) => {
  const { status: authStatus } = useAuth()
  return useQuery({
    queryKey: ['payment_details'],
    queryFn: () => paymentAPI.getPaymentInfo(order_id),
    enabled: authStatus === 'authenticated',
  })
}
