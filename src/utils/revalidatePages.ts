export const revalidatePages = async (options: {
  paths?: string[]
  tags?: string[]
}) => {
  const { paths = [], tags = [] } = options

  return await Promise.allSettled([
    ...paths.map((path) =>
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/revalidate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path }),
      }),
    ),
    ...tags.map((tag) =>
      fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/revalidate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tag }),
      }),
    ),
  ])
}
