'use client'

import { useEffect, useState } from 'react'
import {
  Modal,
  ModalBody,
  ModalContent,
  useDisclosure,
} from '@nextui-org/react'
import { useAuth } from '@/providers/AuthProvider'
import Button from '@/components/shared/Button'
import Link from 'next/link'

export const FillUserdataModal = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure()
  const { user } = useAuth()

  useEffect(() => {
    if (!user) return

    let timeout: NodeJS.Timeout

    if (!user.first_name && !user.last_name) {
      onOpen()
    }

    return () => {
      clearTimeout(timeout)
    }
  }, [onOpen, user])

  return (
    <Modal
      backdrop="blur"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      className="text-white"
    >
      <ModalContent className="bg-black">
        {(onClose) => (
          <ModalBody className="p-6 flex items-center gap-4 [&>path]:fill-white">
            Заполните имя и фамилию
            <Link href="/profile?tab=profile">
              <Button
                onClick={onClose}
                variant="outline"
                className="border border-white"
              >
                Заполнить
              </Button>
            </Link>
          </ModalBody>
        )}
      </ModalContent>
    </Modal>
  )
}
