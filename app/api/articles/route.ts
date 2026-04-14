import { NextResponse } from 'next/server'

import { getArticles } from '@/lib/articles'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  try {
    const articles = await getArticles(searchParams.get('q'))
    return NextResponse.json({ articles })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to load articles.' },
      { status: 500 }
    )
  }
}
