'use client'

import React, { useEffect, useState } from 'react'
import { getTokens } from '@/utils/tokens'
import { useGetProfile } from '@/hooks/useGetProfile'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Button from '@/components/shared/Button'

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const token = getTokens()
  const { status: profileStatus } = useGetProfile(!!token?.refresh)

  if (profileStatus === 'error') {
    return (
      <div className="flex w-full max-h-screen items-center justify-center">
        <p>Ошибка загрузки данных</p>
        <p className="text-sm">Попробуйте войти еще раз</p>
        <Link href="/">
          <Button>Войти</Button>
        </Link>
      </div>
    )
  }

  return <>{children}</>
}

export const useAuth = () => {
  const [status, setStatus] = useState<
    'pending' | 'authenticated' | 'not-authenticated'
  >('pending')
  const token = getTokens()
  const userQuery = useGetProfile(!!token?.refresh)
  const user = userQuery?.data

  const router = useRouter()

  useEffect(() => {
    if (!token?.refresh) {
      setStatus('not-authenticated')
    } else if (user) {
      setStatus('authenticated')
    } else if (userQuery.isError) {
      setStatus('not-authenticated')
    }
  }, [token?.refresh, user, userQuery.isError, userQuery.status])

  const protectRoute = (autoRedirect: boolean = false) => {
    if (status === 'authenticated') return

    if (autoRedirect) router.push('/login')
  }

  const isAuthenticated = status === 'authenticated'

  return {
    user,
    userQuery,
    protectRoute,
    status,
    isAuthenticated,
  }
}
