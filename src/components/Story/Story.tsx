import StoriesGlobalContext from '@/context/Story'
import { StoriesGlobalCtx, StoryProps } from '@/core/interfaces/story.interface'
import React, { useContext } from 'react'

const Story = (props: StoryProps) => {
  const globalContext = useContext<StoriesGlobalCtx>(StoriesGlobalContext)

  const {
    width,
    loader,
    header,
    storyStyles,
    storyInnerContainerStyles = {},
    isActive,
  } = globalContext

  const rendererMessageHandler = (type: string, data: any) => {
    switch (type) {
      case 'UPDATE_VIDEO_DURATION':
        props.getVideoDuration(data.duration)
        return { ack: 'OK' as 'OK' }
      default:
        return { ack: 'ERROR' as 'ERROR' }
    }
  }

  const getStoryContent = () => {
    if (!props.story || !props.story.content) return null;
    let InnerContent = props.story.content
    let config = { width, loader, header, storyStyles }
    if (!InnerContent) return null

    return (
      <InnerContent
        action={props.action}
        isPaused={props.playState}
        isActive={isActive}
        story={props.story}
        config={config}
        messageHandler={rendererMessageHandler}
      />
    )
  }

  return (
    <div
      style={{
        ...styles.story,
        ...storyInnerContainerStyles,
        width,
      }}
    >
      {getStoryContent()}
    </div>
  )
}

const styles = {
  story: {
    display: 'flex',
    position: 'relative' as 'relative',
    overflow: 'hidden',
    alignItems: 'center',
    aspectRatio: '9/16',
  },
  storyContent: {
    position: 'relative',
    width: 'auto',
    maxWidth: '100%',
    maxHeight: '100%',
    margin: 'auto',
  },
}

export default Story
