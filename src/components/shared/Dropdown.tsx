import React, { useState, useEffect, Suspense } from 'react'
import Dropdown, { Option } from 'react-dropdown'
import { BotIcon } from './icons/botIcon'
import { usePathname, useSearchParams, useRouter } from 'next/navigation'

interface DropdownMenuProps {
  options: Option[] | readonly Option[]
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ options }) => {
  const [selectedOption, setSelectedOption] = useState<Option | null>(null)
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    const f = searchParams.get('sortby')
    const selected = options.find((option) => option.value === f)
    if (selected) {
      setSelectedOption(selected)
    }
  }, [options, searchParams])

  const handleDropdownChange = (selected: Option) => {
    setSelectedOption(selected)
    const newParams = new URLSearchParams(searchParams)
    if (selected.value) {
      newParams.set('sortby', selected.value)
    } else {
      newParams.delete('sortby')
    }
    const url = `${pathname}?${newParams.toString()}`
    router.push(url)
  }

  const handleDropdownMenu = () => {
    setTimeout(() => {
      const element = document.querySelector('.Dropdown-menu')
      if (element) {
        element.classList.remove('opacity-0')
        element.classList.add('opacity-100')
      }
    }, 50)
  }

  return (
    <Suspense fallback={<p>Загрузка...</p>}>
      <Dropdown
        className="w-fit cursor-pointer"
        arrowClosed={<BotIcon className="arrow-open" color="var(--black)" />}
        arrowOpen={
          <BotIcon className="arrow-closed rotate-180" color="var(--black)" />
        }
        options={options as Option[]}
        placeholderClassName="primary-hover"
        placeholder="Сортировать по"
        value={selectedOption?.value}
        controlClassName="flex"
        menuClassName="absolute z-50 bg-white p-4 shadow-xl opacity-0 transition-opacity ease-in duration-300"
        onChange={handleDropdownChange}
        onFocus={handleDropdownMenu}
      />
    </Suspense>
  )
}

export default DropdownMenu
