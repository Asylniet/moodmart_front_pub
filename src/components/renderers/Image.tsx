import {
  Renderer as IRenderer,
  Tester,
} from '@/core/interfaces/story.interface'
import React, { useEffect } from 'react'
import WithHeader from './wrapper/withHeader'
import Spinner from '../Story/Spinner'
import WithSeeMore from './wrapper/withSeeMore'
import { Property } from 'csstype'

export const Renderer: IRenderer = ({ story, action, isActive, config }) => {
  const [loaded, setLoaded] = React.useState(false)
  const { width, height, loader, storyStyles } = config
  let computedStyles = {
    ...styles.storyContent,
    ...(storyStyles || {}),
  }

  const imageLoaded = () => {
    setLoaded(true)
    action('play')
  }

  useEffect(() => {
    action('play')
    // do not add action to the dependencies list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive])

  return (
    <WithHeader {...{ story, globalHeader: config.header }}>
      <WithSeeMore {...{ story, action }}>
        <div className="h-full">
          {/*eslint-disable-next-line @next/next/no-img-element*/}
          <img
            style={computedStyles}
            src={story.file}
            onLoad={imageLoaded}
            alt={story.header?.heading}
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
  story: {
    display: 'flex',
    position: 'relative',
    overflow: 'hidden',
  },
  storyContent: {
    width: 'auto',
    height: '100%',
    maxWidth: '100%',
    maxHeight: '100%',
    margin: 'auto',
    objectFit: 'cover' as Property.ObjectFit,
  },
}

export const tester: Tester = (story) => {
  return {
    condition: !story.content && (!story.type || story.type === 'image'),
    priority: 2,
  }
}

const res = {
  renderer: Renderer,
  tester,
}

export default res
