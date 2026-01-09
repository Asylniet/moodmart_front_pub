import React from 'react'
import type {
  Renderer as IRenderer,
  Tester,
} from '@/core/interfaces/story.interface'

const Renderer: IRenderer = (props) => {
  React.useEffect(() => {
    props.action('play')
  }, [props])

  const Content = props.story.originalContent
  return Content ? <Content {...props} /> : null
}

export const tester: Tester = (story) => {
  return {
    condition: !!story.content,
    priority: 2,
  }
}

const res = {
  renderer: Renderer,
  tester,
}

export default res
