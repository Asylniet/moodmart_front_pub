'use client'
import React from 'react'
import Image from 'next/image'
import Button from '@/components/shared/Button'
import Link from 'next/link'
import { useAuth } from '@/providers/AuthProvider'
import { removeTokens } from '@/utils/tokens'
import { useRouter } from 'next/navigation'

const ProfileUserInfo: React.FC = () => {
  const router = useRouter()
  const { user } = useAuth()
  const handleLogout = () => {
    removeTokens()
    router.push('/login')
  }
  return (
    <div className="flex flex-col h-[158px] mx-auto md:mx-0">
      <div className="flex items-center justify-start gap-4 h-[80px] mb-[24px] w-full">
        <div className="relative aspect-square h-full">
          <Image
            src={
              user?.profile_photo ? user?.profile_photo : '/icons/person.svg'
            }
            alt="Profile image"
            fill
            className="rounded-full object-cover"
          />
        </div>

        <div className="ml-2 md:ml-0 text-lg md:text-2xl flex items-center gap-3">
          {!user?.first_name && !user?.last_name ? (
            <>
              <p className="text-center">Нет имени</p>
              <Link href={`/profile?tab=profile`}>
                <Button variant="ghost" size="small" className="mt-1">
                  Добавить
                </Button>
              </Link>
            </>
          ) : (
            <p>
              {user.first_name} {user.last_name}
            </p>
          )}
        </div>
        <Button
          onClick={handleLogout}
          variant="ghost"
          size="small"
          className="ml-auto"
        >
          Выйти
        </Button>
      </div>

      <div className="flex items-center justify-between bg-primary text-white py-2 px-4 max-w-[387px]">
        <div className="flex flex-col">
          <p className="font-medium text-[16px]">Бонусы</p>
          <p className="font-regular text-[14px]">1 бонус = 1 ₸</p>
        </div>

        <p className="font-bold text-[18px]">
          {user?.bonus.toLocaleString('ru-RU')} Б
        </p>
      </div>
    </div>
  )
}

export default ProfileUserInfo
