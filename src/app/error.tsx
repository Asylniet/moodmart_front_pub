'use client'

import Button from '@/components/shared/Button'
import { AuthRequiredError } from '@/utils/exceptions/authRequiredError'
import Link from 'next/link'

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const errors = {
    [AuthRequiredError.name]: <AuthRequiredErrorPage />,
  }
  return (
    <html>
      <body>
        <section className="flex flex-col gap-4 items-center justify-center h-screen">
          {errors[error.name] ?? (
            <>
              <h2>Что-то пошло не так, попробуйте еще раз</h2>
              <Button onClick={() => reset()}>Попробовать еще раз</Button>
            </>
          )}
        </section>
      </body>
    </html>
  )
}

const AuthRequiredErrorPage = () => {
  return (
    <>
      <h2>Войдите, чтобы продолжить</h2>
      <Link href="/login">
        <Button>Войти</Button>
      </Link>
    </>
  )
}
