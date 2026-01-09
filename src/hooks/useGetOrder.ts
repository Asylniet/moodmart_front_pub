import { useQuery } from '@tanstack/react-query'
import { Order } from '@/core/type/order.type'
import { orderAPI } from '@/services/order'

export const useGetOrder = (id: Order['id']) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => orderAPI.getOrder(id),
    refetchInterval: false,
    enabled: !!id
  })
}
