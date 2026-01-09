'use client'
import { FC, useEffect } from 'react'
import Stories from '@/components/Story'
import { useSwiper } from 'swiper/react'
import { Story } from '@/core/interfaces/story.interface'

interface StoryGroupProps {
  stories: Story[]
  isActive?: boolean
  closeStories?: () => void
  initialGroupIndex: number
  setCurrentGroupIndex: React.Dispatch<React.SetStateAction<number>>
}

const StoryGroup: FC<StoryGroupProps> = ({
  stories,
  isActive,
  closeStories,
  initialGroupIndex,
  setCurrentGroupIndex,
}) => {
  const swiper = useSwiper()

  useEffect(() => {
    if (!swiper) return
    if (initialGroupIndex === 0) setCurrentGroupIndex(0)
    swiper.slideTo(initialGroupIndex, 0)
  }, [swiper, initialGroupIndex, setCurrentGroupIndex])

  return (
    <div className="block relative">
      <Stories
        stories={stories}
        defaultInterval={3000}
        width="clamp(300px, 50vw, 400px)"
        storyContainerStyles={{ margin: 'auto' }}
        storyClassname="scale-90 brightness-75"
        activeStoryClassname="scale-100 brightness-100 transition-transform duration-300 ease-in-out"
        isActive={isActive}
        keyboardNavigation
        onAllStoriesEnd={() => {
          if (!swiper) return

          if (swiper.isEnd) {
            closeStories && closeStories()
          } else {
            swiper.slideNext()
          }
        }}
        onPreviousEnd={() => {
          if (!swiper) return

          if (swiper.isBeginning) {
            closeStories && closeStories()
          } else {
            swiper.slidePrev()
          }
        }}
        onClose={closeStories}
      />
    </div>
  )
}

export default StoryGroup
