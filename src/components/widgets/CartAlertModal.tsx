import React, { useEffect } from 'react'
import { Modal, ModalContent, ModalBody, useDisclosure } from '@nextui-org/react'
import Image from 'next/image'
import { Product } from '@/core/type/product.type'
import { CartIcon } from '../shared/icons/cartIcon'

interface CartAlertModalProps {
  product: Product
  isAlreadyInCart: boolean
}

export default function CartAlertModal({ product, isAlreadyInCart }: CartAlertModalProps) {
  const { isOpen, onOpen, onClose } = useDisclosure()

  useEffect(() => {
    if (product) {
      onOpen()
      const timer = setTimeout(() => {
        onClose()
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [product, onOpen, onClose])

  return (
    <Modal
      backdrop="transparent"
      isOpen={isOpen}
      onClose={onClose}
      className="fixed p-2 bg-black top-4 right-4 lg:top-10 lg:right-10 w-[90%] sm:w-auto"
    >
      <ModalContent>
        <ModalBody className="flex items-start gap-4 text-white">
          <div className="flex gap-4 items-center">
            {product.images && product.images.length>0? (
              <Image
                src={product.images[0].photo}
                unoptimized
                width={50}
                height={50}
                layout="fixed"
                alt={product.name}
              />
            ) : (
              <div className="w-[50px] h-[50px] flex items-center justify-center bg-gray-100 text-black">
                <p className="text-xs text-center">нет фото</p>
              </div>
            )}
            <div>
              <div className="flex justify-start items-center gap-1 text-white">
                <CartIcon color={'white'} />
                <p className="text-sm">
                  {isAlreadyInCart ? 'уже добавлен в корзину' : 'добавлен в корзину'}
                </p>
              </div>
              <p className="text-start">{product.name}</p>
            </div>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
