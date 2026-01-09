import React, { useContext } from 'react'
import {
  ProgressContext,
  ProgressProps,
  StoriesGlobalCtx,
} from '@/core/interfaces/story.interface'
import StoriesGlobalContext from '@/context/Story'
import ProgressCtx from '@/context/Progress'
import ProgressWrapper from './ProgressWrapper'

export default function Progress(props: ProgressProps) {
  const { progressStyles } = useContext<StoriesGlobalCtx>(StoriesGlobalContext)
  const { bufferAction, pause } = useContext<ProgressContext>(ProgressCtx)

  const getProgressStyle = ({ active }: { active: number }) => {
    switch (active) {
      case 2:
        return { width: '100%' }
      case 1:
        return { transform: `scaleX(${props.count / 100})` }
      case 0:
        return { width: 0 }
      default:
        return { width: 0 }
    }
  }

  const { width, active } = props
  return (
    <ProgressWrapper width={width} pause={pause} bufferAction={bufferAction}>
      <div
        style={{
          ...styles.inner,
          ...progressStyles,
          ...getProgressStyle({ active }),
        }}
      />
    </ProgressWrapper>
  )
}

const styles: any = {
  inner: {
    background: '#fff',
    height: '100%',
    maxWidth: '100%',
    borderRadius: 2,
    transformOrigin: 'center left',

    WebkitBackfaceVisibility: 'hidden',
    MozBackfaceVisibility: 'hidden',
    msBackfaceVisibility: 'hidden',
    backfaceVisibility: 'hidden',

    WebkitPerspective: 1000,
    MozPerspective: 1000,
    msPerspective: 1000,
    perspective: 1000,
  },
}
