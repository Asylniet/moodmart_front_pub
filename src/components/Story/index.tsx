import React, { useEffect, useState } from 'react'
import {
  StoriesProps,
  StoriesGlobalCtx,
  Story,
  Tester,
  Renderer,
} from '@/core/interfaces/story.interface'
import { renderers as defaultRenderers } from '@/components/renderers/index'
import StoriesGlobalContext from '@/context/Story'
import StoriesContext from '@/context/Stories'
import Container from './Container'
import { getRenderer } from '@/hooks/story/renderers'
import withHeader from '../renderers/wrapper/withHeader'
import withSeeMore from '../renderers/wrapper/withSeeMore'

const Stories = function ({
  width = 360,
  defaultInterval = 4000,
  preloadCount = 1,
  isActive = true,
  ...props
}: StoriesProps) {
  let renderers = props.renderers
    ? props.renderers.concat(defaultRenderers)
    : defaultRenderers
  let context: StoriesGlobalCtx = {
    width,
    preloadCount,
    isActive,
    defaultInterval,
    loader: props.loader,
    header: props.header,
    storyContainerStyles: props.storyContainerStyles,
    storyInnerContainerStyles: props.storyInnerContainerStyles,
    storyStyles: props.storyStyles,
    progressContainerStyles: props.progressContainerStyles,
    progressWrapperStyles: props.progressWrapperStyles,
    progressStyles: props.progressStyles,
    loop: props.loop,
    isPaused: props.isPaused,
    currentIndex: props.currentIndex,
    onStoryStart: props.onStoryStart,
    onStoryEnd: props.onStoryEnd,
    onAllStoriesEnd: props.onAllStoriesEnd,
    onPreviousEnd: props.onPreviousEnd,
    onNext: props.onNext,
    onPrevious: props.onPrevious,
    preventDefault: props.preventDefault,
    keyboardNavigation: props.keyboardNavigation,
    storyClassname: props.storyClassname,
    activeStoryClassname: props.activeStoryClassname,
    onClose: props.onClose,
  }
  const [stories, setStories] = useState<{ stories: Story[] }>({
    stories: generateStories(props.stories, renderers),
  })

  useEffect(() => {
    setStories({ stories: generateStories(props.stories, renderers) })
  }, [props.stories, props.renderers, renderers])

  return (
    <StoriesGlobalContext.Provider value={context}>
      <StoriesContext.Provider value={stories}>
        <Container />
      </StoriesContext.Provider>
    </StoriesGlobalContext.Provider>
  )
}

const generateStories = (
  stories: Story[],
  renderers: { renderer: Renderer; tester: Tester }[],
) => {
  return stories.map((s) => {
    let story: Story = {}

    if (typeof s === 'string') {
      story.file = s
      story.type = 'image'
    } else if (typeof s === 'object') {
      story = Object.assign(story, s)
    }

    let renderer = getRenderer(story, renderers)
    story.originalContent = story.content
    story.content = renderer
    return story
  })
}

export const WithHeader = withHeader
export const WithSeeMore = withSeeMore

export default Stories
