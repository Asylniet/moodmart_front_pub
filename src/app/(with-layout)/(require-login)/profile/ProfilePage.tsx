'use client'

import React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProfileUserInfo from '@/components/shared/ProfileUserInfo'
import Tabs, { Tab } from '@/components/shared/Tabs'
import { User } from '@/core/type/user.type'
import ChangeProfileForm from '@/components/widgets/ChangeProfileForm'
import OrderHistory from '@/components/widgets/OrderHistory'

const tabs = [
  { label: 'Мои заказы', value: 'orders' },
  { label: 'Профиль', value: 'profile' },
] as const

const isValidTabValue = (value: any): value is TabValues => {
  return tabs.some((tab) => tab.value === value)
}

type TabValues = (typeof tabs)[number]['value']

const DEFAULT_TAB: TabValues = 'orders'
const DEFAULT_FILTER = 'by_date'

type ProfilePageProps = {
  user: User
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user }) => {
  const searchParams = useSearchParams()
  const filterQuery = searchParams.get('f') || DEFAULT_FILTER
  const activeTabQuery = searchParams.get('tab') || DEFAULT_TAB
  const activeTab = isValidTabValue(activeTabQuery)
    ? activeTabQuery
    : DEFAULT_TAB

  const tabsContent = {
    orders: <OrderHistory orders={user.orders} />,
    profile: <ChangeProfileForm user={user} />,
  } as const

  const router = useRouter()

  const handleTabClick = (key: string) => {
    router.push(`/profile?tab=${key}`)
  }

  return (
    <div className="mt-28 mb-16 mx-4 lg:mx-20">
      <ProfileUserInfo />

      <Tabs tabs={tabs} activeTab={activeTab} onTabClick={handleTabClick} />
      {tabsContent[activeTab]}
    </div>
  )
}

export default ProfilePage
