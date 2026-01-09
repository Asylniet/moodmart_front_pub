import { usePathname, useRouter, useSearchParams } from 'next/navigation'

export const useRemoveQueryParams = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const queryParams = new URLSearchParams(searchParams.toString())

  return (queryParamsToDelete: string[], shouldPush: boolean = true) => {
    queryParamsToDelete.forEach((param) => queryParams.delete(param))
    const newQueryString = queryParams.toString()
    if (shouldPush)
      router.push(`${pathname}${newQueryString ? '?' + newQueryString : ''}`)

    return queryParams
  }
}
