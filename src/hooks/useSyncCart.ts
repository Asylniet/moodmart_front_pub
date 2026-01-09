import { useEffect, useState } from 'react'
import { useCartStore } from '@/store/cart'
import { useGetCart } from '@/hooks/useGetCart'
import { useCreateCart } from '@/hooks/useCreateCart'
import { useUpdateCart } from '@/hooks/useUpdateCart'
import { useQueryClient } from '@tanstack/react-query'

export const useSyncCart = (enabled?: boolean) => {
  const [isDifferent, setIsDifferent] = useState(false)
  const { cart, setCart, addProductToCart } = useCartStore()
  const { data, status, refetch } = useGetCart(enabled)
  const { mutate: createCart } = useCreateCart()
  const { mutate: updateCart } = useUpdateCart()

  const localCarts = cart?.carts
  console.log({ localCarts })
  useEffect(() => {
    const serverCarts = data?.carts || []
    console.log({ serverCarts })
    if (status === 'success') {
      if (isDifferent) {
        setIsDifferent(false)
        setCart(data)
        return
      }

      if (!serverCarts) return

      const missingOnServerCarts =
        localCarts?.filter(
          (item) => !serverCarts.find((cart) => cart.item === item.item),
        ) || []

      console.log({ missingOnServerCarts })

      serverCarts.forEach((cartItem) => {
        const localCartItem = localCarts?.find(
          (item) => item.item === cartItem.item,
        )

        if (!localCartItem) {
          setIsDifferent(true)
          setCart({
            ...cart!,
            carts: [...cart?.carts!, cartItem],
          })
        } else {
          if (localCartItem.id != cartItem.id) {
            setIsDifferent(true)
          }

          if (localCartItem.quantity > cartItem.quantity) {
            setIsDifferent(true)

            updateCart({
              cart_id: cartItem.id,
              quantity: localCartItem.quantity,
            })
          } else {
            setCart({
              ...cart!,
              carts:
                cart?.carts.map((item) => {
                  if (item.item === cartItem.item) {
                    return {
                      ...item,
                      quantity: cartItem.quantity,
                    }
                  }

                  return item
                }) || [],
            })
          }
        }
      })

      missingOnServerCarts.forEach((missingItem) => {
        createCart(missingItem.item_details, {
          onSuccess: (data) => {
            setIsDifferent(true)

            if (missingItem.quantity > 1) {
              updateCart({
                cart_id: data.id,
                quantity: missingItem.quantity,
              })
            }
          },
        })
      })

      if (isDifferent) {
        refetch()
      }
    }
  }, [status, data, isDifferent, createCart, setCart, updateCart])
}
