'use client'

import { useMediaQuery } from '@/hooks/useMediaQuery'
import Link from 'next/link'
import { Button } from '@nextui-org/react'
import { CartIcon } from '@/components/shared/icons/cartIcon'
import { HeartIcon, HomeIcon, LayoutGridIcon, TagIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/utils/cn'

const NAVIGATION_ITEMS = [
  {
    href: '/',
    label: 'Главная',
    icon: HomeIcon,
    iconProps: {
      color: 'currentColor',
      className: 'w-7 h-7',
    },
    fuzzy: false,
  },
  {
    href: '/catalog',
    label: 'Каталог',
    icon: LayoutGridIcon,
    iconProps: {
      color: 'currentColor',
      className: 'w-7 h-7',
    },
    fuzzy: true,
  },
  {
    href: '/promos',
    label: 'Акции',
    icon: TagIcon,
    iconProps: {
      color: 'currentColor',
      className: 'w-7 h-7',
    },
    fuzzy: true,
  },
  {
    href: '/favorite',
    label: 'Избранное',
    icon: HeartIcon,
    iconProps: {
      color: 'currentColor',
      className: 'w-7 h-7',
    },
    fuzzy: true,
  },
  {
    href: '/cart',
    label: 'Корзина',
    icon: CartIcon,
    iconProps: {
      color: 'currentColor',
      className: 'w-8 h-8',
    },
    fuzzy: true,
  },
] as const

export default function BottomNavigation() {
  const isMobile = useMediaQuery('(max-width: 48rem)')
  const pathname = usePathname()

  if (!isMobile) return null

  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur py-2 z-50">
      <ul className="flex items-center justify-between">
        {NAVIGATION_ITEMS.map((item, index) => {
          const IconComponent = item.icon
          const isActive = item.fuzzy
            ? pathname.startsWith(item.href)
            : pathname === item.href

          return (
            <li key={index} className="flex-1">
              <Link href={item.href} className="block text-center text-xs">
                <Button
                  isIconOnly
                  className={cn('group flex-col w-full hover:text-primary', {
                    'font-bold': isActive,
                  })}
                >
                  <IconComponent strokeWidth={1} {...item.iconProps} />
                  {item.label}
                </Button>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
