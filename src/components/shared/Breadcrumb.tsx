'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FC } from 'react'

interface Breadcrumb {
  label?: string
  href: string
}

interface BreadcrumbProps {
  customBreadcrumbs?: Breadcrumb[]
  className?: string
}

const Breadcrumb: FC<BreadcrumbProps> = ({ customBreadcrumbs, className }) => {
  const pathname = usePathname()
  const pathSegments = pathname.split('/').filter(Boolean)

  let breadcrumbs: Breadcrumb[]
  if (customBreadcrumbs && customBreadcrumbs.length > 0) {
    breadcrumbs = customBreadcrumbs
    breadcrumbs.unshift({ label: 'главная', href: '/' })
  } else {
    const knownSegments: Breadcrumb[] = [
      {
        label: 'каталог',
        href: 'catalog',
      },
      {
        label: 'избранное',
        href: 'favorite',
      },
      {
        label: 'корзина',
        href: 'cart',
      },
      {
        label: 'бренды',
        href: 'brands',
      },
      {
        label: 'акции',
        href: 'promos',
      },
    ]

    breadcrumbs = knownSegments.filter((segment) =>
      pathSegments.includes(segment.href),
    )
    breadcrumbs.unshift({ label: 'главная', href: '/' })
  }

  return (
    <div className={className}>
      {breadcrumbs.map((breadcrumb, index) => (
        <span key={index}>
          <Link
            className="font-sans cursor-pointer primary-hover text-18px"
            href={`/${breadcrumb.href}`}
          >
            {breadcrumb.label}
          </Link>
          <span className="mx-1">
            {index < breadcrumbs.length - 1 && ' / '}
          </span>
        </span>
      ))}
    </div>
  )
}

export default Breadcrumb
