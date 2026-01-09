import React, { useEffect } from 'react'
import {
  Modal,
  ModalContent,
  ModalBody,
  useDisclosure,
} from '@nextui-org/react'
import Button from '@/components/shared/Button'
import Link from 'next/link'

interface LoginAlertModalProps {
  onClose: () => void
}

const TIMER = 2000

export default function LoginAlertModal({
  onClose: onCloseCallback,
}: LoginAlertModalProps) {
  const { isOpen, onOpen, onClose } = useDisclosure()

  useEffect(() => {
    onOpen()
    const timer = setTimeout(() => {
      onClose()
    }, TIMER)
    const timer2 = setTimeout(() => {
      onCloseCallback()
    }, TIMER + 300)
    return () => clearTimeout(timer)
  }, [onCloseCallback, onOpen, onClose])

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
            <div className="flex flex-col justify-start items-center gap-3 text-white">
              <p className="text-sm">Войдите, чтобы добавить товар в корзину</p>
              <Button
                variant="outline"
                size="small"
                className="border border-white"
              >
                <Link href="/login">Войти</Link>
              </Button>
            </div>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}
