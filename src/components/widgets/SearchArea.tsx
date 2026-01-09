'use client'
import React, { useState, useRef } from 'react'
import Button from '../shared/Button'
import { SearchIcon } from '../shared/icons/searchIcon'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { productsAPI } from '@/services/product'
import useDebounce from '@/hooks/useDebounce'
import { Skeleton } from '@nextui-org/react'
import Link from 'next/link'

export const SearchArea: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('')
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const handleSearch = async () => {
    router.push(`/catalog?q=${encodeURIComponent(searchQuery)}`)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch()
    }
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value)
  }

  const debouncedSearch = useDebounce(searchQuery, 500)

  const { data, error } = useQuery({
    queryKey: ['items', 'search', debouncedSearch],
    queryFn: () => productsAPI.getAllProducts({ name: debouncedSearch }),
    staleTime: 5000,
    enabled: !!debouncedSearch,
  })

  return (
    <div className="max-w-screen-md">
      <div className="flex items-center border focus-within:border-primary w-full max-w-full bg-white">
        <SearchIcon color="var(--grey)" className="mx-1" />
        <input
          ref={inputRef}
          className="w-full"
          placeholder="Например: пудра"
          value={searchQuery}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <Button variant="primary" className="h-[150%]" onClick={handleSearch}>
          Найти
        </Button>
      </div>
      <div className="py-2">
        {error ? 'Произошла ошибка при поиске' : null}
        {data && data.results && data.results.length > 0 && (
          <div className="space-y-2 text-sm">
            <div className="text-xs">Найдено {data.count} результатов</div>
            {data.results.slice(0, 5).map((product) => (
              <Link
                className="block hover:text-primary"
                key={product.id}
                href={`/product/${product.id}`}
              >
                {product.name}
              </Link>
            ))}
            <Link
              className="block mt-4"
              href={`/catalog?q=${encodeURIComponent(searchQuery)}`}
            >
              <Button variant="outline" size="small">
                Показать больше
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
