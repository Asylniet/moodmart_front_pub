import React, { Suspense } from 'react'
import ConfirmPage from '@/app/(auth)/confirm/ConfirmPage'
import { redirect } from 'next/navigation'

const PageConfirm: React.FC<{
  searchParams: { [key: string]: string | string[] | undefined }
}> = ({ searchParams }) => {
  const uid = searchParams.uid as string
  const phoneNumber = searchParams.p as string

  if (!uid || !phoneNumber) {
    redirect('/login')
  }

  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <ConfirmPage uid={uid} phoneNumber={phoneNumber} />
    </Suspense>
  )
}

export default PageConfirm
