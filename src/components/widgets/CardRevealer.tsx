'use client'

import React from 'react'
import { DropdownBigIcon } from '../shared/icons/dropdownBigIcon'
import { DropupIcon } from '../shared/icons/dropupIcon'
import { cn } from '@/utils/cn'

interface CardProps {
  title: string
  step: string
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void // Callback function to notify parent when card is closed
  onOpen: () => void // Callback function to notify parent when card is opened
  text?: React.ReactNode
  className?: string
}

const CardRevealer: React.FC<CardProps> = ({
  title,
  step,
  children,
  isOpen,
  onClose,
  onOpen,
  text,
  className,
}) => {
  const toggleOpen = () => {
    if (isOpen) onClose()
    else onOpen()
  }

  return (
    <div className={cn('bg-white py-4 px-8 border', className)}>
      <div className="flex items-center">
        <h2 className="text-[24px] font-bold my-4">
          {step}&nbsp;{title}
        </h2>
        {isOpen ? (
          <DropupIcon
            color="black"
            onClick={toggleOpen}
            className="focus:outline-none"
          />
        ) : (
          <DropdownBigIcon
            color="black"
            onClick={toggleOpen}
            className="focus:outline-none"
          />
        )}
      </div>

      <div
        className={`flex flex-col transition-all duration-700 overflow-hidden ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}
      >
        <div className={`mt-4 w-full`}>{children}</div>
      </div>
      {isOpen && <p className="mb-4">{text}</p>}
    </div>
  )
}

export default CardRevealer
