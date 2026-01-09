'use client'
import React from 'react'
import StepSideBarGift from '@/components/shared/StepSideBarGift'
import TabsLink from '@/components/shared/TabsLink'
import useIsMobile from '@/hooks/useIsMobile'

const tabs = [
  { step: 1, label: 'дизайн', path: '/gift' },
  { step: 2, label: 'номинал', path: '/gift/nominal' },
  { step: 3, label: 'кому', path: '/gift/recipient' },
  { step: 4, label: 'время', path: '/gift/time' },
  { step: 5, label: 'оплата', path: '/gift/payment' },
]

export default function GiftLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isMobile = useIsMobile()

  return (
    <div className="mt-28 flex flex-wrap items-center mx-4 lg:mx-20">
      {isMobile ? <TabsLink tabs={tabs} /> : null}
      <div className="flex w-full max-w-6xl mt-10">
        {isMobile ? null : <StepSideBarGift />}
        <div className="flex flex-col w-full lg:w-4/5 p-4">
          {children}
        </div>
      </div>
    </div>
  )
}
