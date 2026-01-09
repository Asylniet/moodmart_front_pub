import React, { ReactNode, useState } from 'react'
import { BotIcon } from './icons/botIcon'
import Button from '@/components/shared/Button'

export type DropdownFilterProps = {
  children: ReactNode
  initOpen: boolean
  name: string
  className?: string
  iconPosition?: 'before' | 'after'
  button?: boolean
  unCheck?: () => void
  subtitle?: React.ReactNode
}

const DropdownFilter: React.FC<DropdownFilterProps> = ({
  initOpen,
  name,
  children,
  className,
  iconPosition = 'before', // default to 'before'
  button = false,
  unCheck,
  subtitle,
}) => {
  const [isOpen, setIsOpen] = useState(initOpen)

  const toggleDropdown = () => {
    setIsOpen((prevState) => !prevState)
  }

  return (
    <div>
      <div className="flex justify-between items-end">
        <div
          className={`flex cursor-pointer items-center`}
          onClick={toggleDropdown}
        >
          {iconPosition === 'before' && (
            <BotIcon
              className={`transition-transform duration-300 mr-2 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
              color="var(--black)"
              strokeWidth={2}
              size={18}
            />
          )}
          <h3 className={`${className ?? 'text-22px font-semi-bold'}`}>
            {name}
          </h3>
          {!!subtitle && (
            <div className="font-semibold bg-primary text-white rounded-full px-2 ml-2">
              {subtitle}
            </div>
          )}
          {iconPosition === 'after' && (
            <BotIcon
              className={`transition-transform duration-300 ml-2 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
              color="var(--black)"
              strokeWidth={2}
              size={18}
            />
          )}
        </div>
        {button && (
          <Button
            variant="transparent"
            onClick={unCheck}
            className="hover:text-black"
          >
            сбросить
          </Button>
        )}
      </div>
      <div
        className={`duration-300 px-6 grid transition-[grid-template-rows] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden mt-3">{children}</div>
      </div>
    </div>
  )
}

export default DropdownFilter
