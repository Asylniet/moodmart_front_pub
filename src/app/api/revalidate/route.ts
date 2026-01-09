import { NextRequest, NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(request: NextRequest) {
  const { path, tag } = await request.json()

  try {
    if (path) {
      revalidatePath(path)
      return NextResponse.json({
        revalidated: true,
        path,
        timestamp: new Date().toISOString(),
      })
    }

    if (tag) {
      revalidateTag(tag)
      return NextResponse.json({
        revalidated: true,
        tag,
        timestamp: new Date().toISOString(),
      })
    }

    return NextResponse.json(
      { message: 'Missing path or tag' },
      { status: 400 },
    )
  } catch (err) {
    return NextResponse.json(
      {
        message: 'Error revalidating',
        error: err instanceof Error ? err.message : 'Unknown error',
      },
      { status: 500 },
    )
  }
}
