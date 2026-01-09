import { Story } from '@/core/interfaces/story.interface'
import { useEffect } from 'react'

const cacheContent = async (contents: Story[]) => {
  const promises = contents.map((content) => {
    return new Promise(function (resolve, reject) {
      if (!content.file) return

      if (content.type === 'video') {
        const video = document.createElement('video')
        video.src = content.file
        video.onloadeddata = resolve
        video.onerror = reject
        return
      }

      const img = new Image()
      img.src = content.file
      img.onload = resolve
      img.onerror = reject
    })
  })

  await Promise.all(promises)
}

const urlsLoaded = new Set<string>()

const markUrlsLoaded = (contents: Story[]) => {
  contents.forEach((content) => {
    urlsLoaded.add(content.file!)
  })
}

const shouldPreload = (content: Story) => {
  if (!content.file) return false
  if (urlsLoaded.has(content.file)) return false
  if (content.preloadResource !== undefined) return content.preloadResource
  if (content.type === 'video') return false

  return true
}

export const usePreLoader = (
  contents: Story[],
  cursor: number,
  preloadCount: number,
) => {
  useEffect(() => {
    const start = cursor + 1
    const end = cursor + preloadCount + 1

    const toPreload = contents.slice(start, end).filter(shouldPreload)

    markUrlsLoaded(toPreload)
    cacheContent(toPreload)
  }, [cursor, preloadCount, contents])
}
