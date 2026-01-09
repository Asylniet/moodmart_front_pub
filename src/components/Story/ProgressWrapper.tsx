import StoriesGlobalContext from '@/context/Story'
import {
  ProgressWrapperProps,
  StoriesGlobalCtx,
} from '@/core/interfaces/story.interface'
import React, { useContext } from 'react'

const ProgressWrapper = (props: ProgressWrapperProps) => {
  const { progressWrapperStyles } =
    useContext<StoriesGlobalCtx>(StoriesGlobalContext)

  return (
    <div
      style={{
        ...styles.progress,
        ...progressWrapperStyles,
        ...getProgressWrapperStyle(props),
      }}
    >
      {props.children}
    </div>
  )
}

const getProgressWrapperStyle = ({ width }: { width: number }) => ({
  width: `${width * 100}%`,
})

const styles = {
  progress: {
    height: 2,
    maxWidth: '100%',
    background: '#555',
    margin: 2,
    borderRadius: 2,
    WebkitBackfaceVisibility: 'hidden' as const,
    MozBackfaceVisibility: 'hidden' as const,
    msBackfaceVisibility: 'hidden',
    backfaceVisibility: 'hidden' as const,
  },
}

export default ProgressWrapper
