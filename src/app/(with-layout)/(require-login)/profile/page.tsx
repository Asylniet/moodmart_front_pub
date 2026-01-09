'use client'
import React, { Suspense } from 'react'
import ProfilePage from '@/app/(with-layout)/(require-login)/profile/ProfilePage'
import { useAuth } from '@/providers/AuthProvider'

const PageProfile: React.FC = () => {
  const { user, protectRoute } = useAuth()

  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <ProfilePage user={user!} />
    </Suspense>
  )
}

export default PageProfile
