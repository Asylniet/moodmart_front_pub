import * as React from 'react'
import {
  Renderer as IRenderer,
  Tester,
} from '@/core/interfaces/story.interface'

export const Renderer: IRenderer = ({ story, action }) => {
  React.useEffect(() => {
    action('play')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story])

  return (
    <div style={styles.storyContent}>
      <p style={styles.text}>This story could not be loaded.</p>
    </div>
  )
}

const styles = {
  storyContent: {
    width: '100%',
    maxHeight: '100%',
    margin: 'auto',
  },
  text: {
    textAlign: 'center' as 'center',
    color: 'white',
    width: '90%',
    margin: 'auto',
  },
}

export const tester: Tester = () => {
  return {
    condition: true,
    priority: 1,
  }
}

const res = {
  renderer: Renderer,
  tester,
}

export default res
