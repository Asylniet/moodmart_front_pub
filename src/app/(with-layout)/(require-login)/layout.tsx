'use client'
import { PropsWithChildren, useEffect, useState } from 'react'
import { useAuth } from '@/providers/AuthProvider'
import Link from 'next/link'
import Button from '@/components/shared/Button'

type LoginRequiredLayoutProps = PropsWithChildren

const LoginRequiredLayout: React.FC<LoginRequiredLayoutProps> = ({
  children,
}) => {
  const { status } = useAuth()

  if (status === 'pending') {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        Загрузка...
      </div>
    )
  }

  if (status === 'not-authenticated') {
    return (
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center">
        <p>Войдите в свой аккаунт, чтобы открыть эту страницу</p>
        <Link href="/login">
          <Button>Войти</Button>
        </Link>
      </div>
    )
  }

  return children
}

export default LoginRequiredLayout
