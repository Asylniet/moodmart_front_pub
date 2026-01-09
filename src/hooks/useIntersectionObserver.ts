import { useEffect, useRef, useState, MutableRefObject } from 'react'

type UseIntersectionObserverOptions = {
  root?: Element | null
  rootMargin?: string
  threshold?: number | number[]
  onChange?: (inView: boolean, entry: IntersectionObserverEntry) => void
  onEnterView?: (entry: IntersectionObserverEntry) => void
  onLeaveView?: (entry: IntersectionObserverEntry) => void
}

type UseIntersectionObserverResult<T extends HTMLElement> = {
  inView: boolean
  ref: MutableRefObject<T | null>
}

const useIntersectionObserver = <T extends HTMLElement>({
  root = null,
  rootMargin = '0px',
  threshold = 0,
  onChange,
  onEnterView,
  onLeaveView,
}: UseIntersectionObserverOptions): UseIntersectionObserverResult<T> => {
  const [inView, setInView] = useState(false)
  const ref = useRef<T>(null)

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0]
      const isInView = entry.isIntersecting

      if (isInView && !inView) {
        onEnterView?.(entry)
      } else if (!isInView && inView) {
        onLeaveView?.(entry)
      }

      setInView(isInView)
      onChange?.(isInView, entry)
    }

    const observerOptions = {
      root,
      rootMargin,
      threshold,
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    const currentRef = ref.current

    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [root, rootMargin, threshold, onChange, onEnterView, onLeaveView, inView])

  return { inView, ref }
}

export default useIntersectionObserver
