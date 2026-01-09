import * as React from 'react'
import {
  Renderer as IRenderer,
  Tester,
} from '@/core/interfaces/story.interface'
import WithHeader from './wrapper/withHeader'
import WithSeeMore from './wrapper/withSeeMore'
import Spinner from '../Story/Spinner'
import { useEffect } from 'react'

export const Renderer: IRenderer = ({
  story,
  action,
  isPaused,
  config,
  isActive,
  messageHandler,
}) => {
  const [loaded, setLoaded] = React.useState(false)
  const [muted, setMuted] = React.useState(story.muted || false)
  const { width, height, loader, storyStyles } = config

  let computedStyles = {
    ...styles.storyContent,
    ...(storyStyles || {}),
  }

  let vid = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    if (vid.current) {
      if (isPaused) {
        vid.current.pause()
      } else {
        vid.current.play().catch(() => {})
      }
    }
  }, [isPaused])

  const onWaiting = () => {
    action('pause', true)
  }

  const onPlaying = () => {
    action('play', true)
  }

  const videoLoaded = () => {
    messageHandler('UPDATE_VIDEO_DURATION', { duration: vid.current?.duration })
    setLoaded(true)
    if (!isActive) return
    vid.current
      ?.play()
      .then(() => {
        action('play')
      })
      .catch(() => {
        setMuted(true)
        vid.current?.play().finally(() => {
          action('play')
        })
      })
  }

  useEffect(() => {
    videoLoaded()
    // do not add videoLoaded to the dependencies list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive])

  return (
    <WithHeader {...{ story, globalHeader: config.header }}>
      <WithSeeMore {...{ story, action }}>
        <div style={styles.videoContainer}>
          <video
            ref={vid}
            style={computedStyles}
            src={story.file}
            controls={false}
            onLoadedData={videoLoaded}
            playsInline
            onWaiting={onWaiting}
            onPlaying={onPlaying}
            muted={muted}
            webkit-playsinline="true"
          />
          {!loaded && (
            <div
              style={{
                width: width,
                height: height,
                position: 'absolute',
                left: 0,
                top: 0,
                background: 'rgba(0, 0, 0, 0.9)',
                zIndex: 9,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: '#ccc',
              }}
            >
              {loader || <Spinner />}
            </div>
          )}
        </div>
      </WithSeeMore>
    </WithHeader>
  )
}

const styles = {
  storyContent: {
    width: 'auto',
    maxWidth: '100%',
    maxHeight: '100%',
    margin: 'auto',
  },
  videoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}

export const tester: Tester = (story) => {
  return {
    condition: story.type === 'video',
    priority: 2,
  }
}

const res = {
  renderer: Renderer,
  tester,
}

export default res
