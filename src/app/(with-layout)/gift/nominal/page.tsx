import { Suspense } from 'react'
import NominalPage from '@/app/(with-layout)/gift/nominal/nominalPage'

export default function PageNominal() {
  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <NominalPage />
    </Suspense>
  )
}
