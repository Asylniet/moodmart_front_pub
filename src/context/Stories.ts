import React from 'react'
import {
  StoriesContext as StoriesContextInterface,
  Story,
} from '@/core/interfaces/story.interface'

export const initialContext: { stories: Story[] } = {
  stories: [],
}

const StoriesContext =
  React.createContext<StoriesContextInterface>(initialContext)

export default StoriesContext
