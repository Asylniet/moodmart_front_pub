import React, { useEffect } from 'react'
import {
  Modal,
  ModalContent,
  ModalBody,
  useDisclosure,
} from '@nextui-org/react'

type AlertModalProps = {
  message: string
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}

const AlertModal: React.FC<AlertModalProps> = ({
  message,
  isOpen,
  onOpenChange,
}) => {
  const { onClose } = useDisclosure()

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onOpenChange(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [isOpen, onOpenChange])

  return (
    <Modal
      backdrop="transparent"
      isOpen={isOpen}
      onClose={onClose}
      className="fixed p-2 bg-black top-4 right-4 lg:top-10 lg:right-10 w-[90%] sm:w-auto"
    >
      <ModalContent>
        <ModalBody className="flex items-start gap-4 text-white">
          <p className="text-sm">{message}</p>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default AlertModal
