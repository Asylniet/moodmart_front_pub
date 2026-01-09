import React, { Suspense } from 'react'
import FavoritePage from '@/app/(with-layout)/favorite/favoritePage'

const FavoritePageServer: React.FC = () => {
  return (
    <Suspense fallback={<div className="animate-pulse w-36 h-3"></div>}>
      <FavoritePage />
    </Suspense>
  )
}

export default FavoritePageServer
