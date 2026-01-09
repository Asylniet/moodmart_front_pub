type PageNumberOptions = {
  url?: string
  pattern?: string
}

export const getPageNumber = ({
  url,
  pattern = 'page=',
}: PageNumberOptions): number | undefined => {
  if (!url) return undefined
  const match = url.match(new RegExp(`${pattern}(\\d+)`))
  return match ? parseInt(match[1], 10) : undefined
}
