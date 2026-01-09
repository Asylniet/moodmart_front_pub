import React, {
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react'
import Story from './Story'
import {
  StoriesGlobalCtx,
  StoriesContext as StoriesContextInterface,
  Action,
} from '@/core/interfaces/story.interface'
import useIsMounted from '@/hooks/story/useIsMounter'
import StoriesGlobalContext from '@/context/Story'
import StoriesContext from '@/context/Stories'
import { usePreLoader } from '@/hooks/story/usePreloader'
import ProgressArray from './ProgressArray'
import ProgressContext from '@/context/Progress'

export default function Container() {
  const [currentId, setCurrentId] = useState<number>(0)
  const [pause, setPause] = useState<boolean>(true)
  const [bufferAction, setBufferAction] = useState<boolean>(true)
  const [videoDuration, setVideoDuration] = useState<number>(0)
  const isMounted = useIsMounted()

  let mousedownId = useRef<any>()

  const {
    width,
    loop,
    currentIndex,
    isPaused,
    keyboardNavigation,
    preventDefault,
    storyContainerStyles = {},
    onAllStoriesEnd,
    onPreviousEnd,
    onPrevious,
    onNext,
    preloadCount,
    storyClassname,
    activeStoryClassname,
    isActive,
  } = useContext<StoriesGlobalCtx>(StoriesGlobalContext)
  const { stories } = useContext<StoriesContextInterface>(StoriesContext)

  const toggleState: Action = useCallback(
    (action, bufferAction) => {
      if (isActive) {
        setPause(action === 'pause')
        setBufferAction(!!bufferAction)
      }
    },
    [isActive],
  )

  usePreLoader(stories, currentId, preloadCount!)

  useEffect(() => {
    if (typeof currentIndex === 'number') {
      if (currentIndex >= 0 && currentIndex < stories.length) {
        setCurrentIdWrapper(() => currentIndex)
      } else {
        console.error(
          'Index out of bounds. Current index was set to value more than the length of stories array.',
          currentIndex,
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, stories.length])

  useEffect(() => {
    if (typeof isPaused === 'boolean') {
      setPause(isPaused)
    }
  }, [isPaused])

  useEffect(() => {
    if (!isActive) setPause(true)
  }, [isActive, setPause])

  useEffect(() => {
    if (!isActive) return
    const isClient = typeof window !== 'undefined' && window.document
    if (
      isClient &&
      typeof keyboardNavigation === 'boolean' &&
      keyboardNavigation
    ) {
      document.addEventListener('keydown', handleKeyDown)
      document.addEventListener('keyup', handleKeyUp)
      return () => {
        document.removeEventListener('keydown', handleKeyDown)
        document.removeEventListener('keyup', handleKeyUp)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, keyboardNavigation])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          previous()
          break
        case 'ArrowRight':
          next({ isSkippedByUser: true })
          break
        case ' ':
          e.preventDefault()
          toggleState('pause')
          break
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [toggleState],
  )

  const handleKeyUp = (e: KeyboardEvent) => {
    switch (e.key) {
      case ' ':
        e.preventDefault()
        toggleState('play')
        break
    }
  }

  const setCurrentIdWrapper = (callback: (num: number) => number) => {
    setCurrentId(callback)
    toggleState('pause', true)
  }

  // eslint-disable-next-line
  const previous = () => {
    if (onPrevious != undefined) {
      onPrevious()
    }
    if (isMounted()) {
      setCurrentIdWrapper((prev) => {
        if (prev > 0) return prev - 1
        onPreviousEnd && onPreviousEnd()
        return prev
      })
    }
  }

  // eslint-disable-next-line
  const next = (options?: { isSkippedByUser?: boolean }) => {
    if (!isActive) return
    if (onNext != undefined && options?.isSkippedByUser) {
      onNext()
    }
    if (isMounted()) {
      if (loop) {
        updateNextStoryIdForLoop()
      } else {
        updateNextStoryId()
      }
    }
  }

  const updateNextStoryIdForLoop = () => {
    setCurrentIdWrapper((prev) => {
      if (prev >= stories.length - 1) {
        onAllStoriesEnd && onAllStoriesEnd(currentId, stories)
      }
      return (prev + 1) % stories.length
    })
  }

  const updateNextStoryId = () => {
    setCurrentIdWrapper((prev) => {
      if (prev < stories.length - 1) return prev + 1
      onAllStoriesEnd && onAllStoriesEnd(currentId, stories)
      return prev
    })
  }

  const debouncePause = useCallback(
    (e: MouseEvent | TouchEvent) => {
      e.preventDefault()
      mousedownId.current = setTimeout(() => {
        toggleState('pause')
      }, 200)
    },
    [toggleState],
  )

  const mouseUp = useCallback(
    (type: string) => (e: MouseEvent | TouchEvent) => {
      e.preventDefault()
      mousedownId.current && clearTimeout(mousedownId.current)
      if (pause) {
        toggleState('play')
      } else {
        type === 'next' ? next({ isSkippedByUser: true }) : previous()
      }
    },
    [next, pause, previous, toggleState],
  )

  const getVideoDuration = (duration: number) => {
    setVideoDuration(duration * 1000)
  }

  const nextRef = useRef<HTMLDivElement>(null)
  const prevRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prevNode = prevRef.current
    if (!prevNode) return

    const touchStartHandler = (e: TouchEvent) => debouncePause(e)
    const touchEndHandler = (e: TouchEvent) => mouseUp('previous')(e)
    const mouseDownHandler = (e: MouseEvent) => debouncePause(e)
    const mouseUpHandler = (e: MouseEvent) => mouseUp('previous')(e)

    prevNode.addEventListener('touchstart', touchStartHandler, {
      passive: false,
    })
    prevNode.addEventListener('touchend', touchEndHandler, { passive: false })
    prevNode.addEventListener('mousedown', mouseDownHandler)
    prevNode.addEventListener('mouseup', mouseUpHandler)

    return () => {
      prevNode.removeEventListener('touchstart', touchStartHandler)
      prevNode.removeEventListener('touchend', touchEndHandler)
      prevNode.removeEventListener('mousedown', mouseDownHandler)
      prevNode.removeEventListener('mouseup', mouseUpHandler)
    }
  }, [debouncePause, mouseUp])

  useEffect(() => {
    const nextNode = nextRef.current
    if (!nextNode) return

    const touchStartHandler = (e: TouchEvent) => debouncePause(e)
    const touchEndHandler = (e: TouchEvent) => mouseUp('next')(e)
    const mouseDownHandler = (e: MouseEvent) => debouncePause(e)
    const mouseUpHandler = (e: MouseEvent) => mouseUp('next')(e)

    nextNode.addEventListener('touchstart', touchStartHandler, {
      passive: false,
    })
    nextNode.addEventListener('touchend', touchEndHandler, { passive: false })
    nextNode.addEventListener('mousedown', mouseDownHandler)
    nextNode.addEventListener('mouseup', mouseUpHandler)

    return () => {
      nextNode.removeEventListener('touchstart', touchStartHandler)
      nextNode.removeEventListener('touchend', touchEndHandler)
      nextNode.removeEventListener('mousedown', mouseDownHandler)
      nextNode.removeEventListener('mouseup', mouseUpHandler)
    }
  }, [debouncePause, mouseUp])

  return (
    <div
      style={{
        ...styles.container,
        ...storyContainerStyles,
        ...{ width },
      }}
      className={`${isActive ? activeStoryClassname : storyClassname}`}
    >
      <ProgressContext.Provider
        value={{
          bufferAction: bufferAction,
          videoDuration: videoDuration,
          currentId,
          pause,
          next,
        }}
      >
        <ProgressArray />
      </ProgressContext.Provider>
      <Story
        action={toggleState}
        bufferAction={bufferAction}
        playState={pause}
        story={stories[currentId]}
        getVideoDuration={getVideoDuration}
      />
      {!preventDefault && (
        <div style={styles.overlay}>
          <div style={{ width: '50%', zIndex: 999 }} ref={prevRef} id="prev" />
          <div style={{ width: '50%', zIndex: 999 }} ref={nextRef} id="next" />
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    background: '#111',
    position: 'relative' as const,
    WebkitUserSelect: 'none' as const,
    aspectRatio: '9/16',
  },
  overlay: {
    position: 'absolute' as const,
    height: 'calc(100% - 70px)',
    width: '100%',
    bottom: 0,
    display: 'flex',
  },
}
