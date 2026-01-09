import { StoriesGlobalCtx } from '@/core/interfaces/story.interface'
import React from 'react'

export const initialContext = {
  defaultInterval: 4000,
  width: 360,
  height: 640,
}

const StoriesGlobalContext =
  React.createContext<StoriesGlobalCtx>(initialContext)

export default StoriesGlobalContext
