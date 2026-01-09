import { Suspense } from 'react'
import TimePage from '@/app/(with-layout)/gift/time/timePage'

export default function PageTime() {
  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <TimePage />
    </Suspense>
  )
}
