import React, { useState } from 'react'
import { capitalize } from '@/utils/string'
import { BotIcon } from '@/components/shared/icons/botIcon'
import Button from '@/components/shared/Button'
import { cn } from '@/utils/cn'

export type CheckBoxItem = {
  id: number
  name: string
  childItems?: CheckBoxItem[]
}

type CheckBoxItemProps = {
  className?: string
  item: CheckBoxItem
  toggleItem: (id: CheckBoxItem['id']) => void
  selectedItems: CheckBoxItem['id'][]
}

const CheckBoxItem: React.FC<CheckBoxItemProps> = ({
  item,
  className,
  toggleItem,
  selectedItems,
}) => {
  const hasChildren = item.childItems && item.childItems.length > 0

  const [isOpen, setIsOpen] = useState(
    hasChildren &&
      (item.childItems?.length === 1 || selectedItems.includes(item.id)),
  )

  const toggleDropdown = () => {
    setIsOpen((prevState) => !prevState)
  }

  return (
    <div key={item.id} className={cn('category-item min-h-8', className)}>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={selectedItems.includes(item.id)}
            onChange={() => toggleItem(item.id)}
            className="text-24px"
          />
          <p className="font-medium text-18px">{capitalize(item.name)}</p>
        </label>
        {hasChildren && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 py-1 px-2"
            onClick={toggleDropdown}
          >
            <BotIcon
              className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
              color="var(--black)"
              strokeWidth={2}
              size={18}
            />
          </Button>
        )}
      </div>
      {hasChildren && (
        <div
          className={`duration-300 grid transition-[grid-template-rows] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="overflow-hidden">
            <CheckBoxTree
              items={item.childItems!}
              toggleItem={toggleItem}
              selectedItems={selectedItems}
              className="pl-6 pt-1 space-y-2"
            />
          </div>
        </div>
      )}
    </div>
  )
}

type CheckBoxTreeProps = Omit<CheckBoxItemProps, 'item'> & {
  items: CheckBoxItem[]
}

const CheckBoxTree: React.FC<CheckBoxTreeProps> = ({
  className = '',
  items,
  toggleItem,
  selectedItems,
}) => {
  if (items.length === 0) return null

  return (
    <div className={className}>
      {items.map((item) => (
        <CheckBoxItem
          key={item.id}
          item={item}
          selectedItems={selectedItems}
          toggleItem={toggleItem}
        />
      ))}
    </div>
  )
}

export default CheckBoxTree
