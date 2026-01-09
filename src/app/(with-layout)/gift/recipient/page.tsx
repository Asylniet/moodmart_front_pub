import { Suspense } from 'react'
import RecipientPage from '@/app/(with-layout)/gift/recipient/recipientPage'

export default function PageRecipient() {
  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <RecipientPage />
    </Suspense>
  )
}
