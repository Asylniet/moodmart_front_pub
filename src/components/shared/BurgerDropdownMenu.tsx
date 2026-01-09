import Link from 'next/link'
import { useRouter } from 'next/navigation'

export function BurgerDropdownMenu() {
  const router = useRouter()

  return (
    <div className="w-full py-2">
      <Link
        href={'/catalog'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        каталог
      </Link>
      <Link
        href={'/brands'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        бренды
      </Link>
      <Link
        href={'/'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        новинки
      </Link>
      <Link
        href={'/promos'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        акции
      </Link>
      <Link
        href={'/gift'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        подарочные карты
      </Link>
      <Link
        href={'/profile'}
        className="block px-4 py-2 text-gray-800 hover:bg-gray-100"
      >
        профиль
      </Link>
    </div>
  )
}
