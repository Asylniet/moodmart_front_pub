import { notFound } from 'next/navigation'

export default function TestPage() {
  if (process.env.NODE_ENV === 'production') notFound()

  return <div className="mt-24"></div>
}
