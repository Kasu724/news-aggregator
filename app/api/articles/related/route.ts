import { NextResponse } from 'next/server'

import { getRelatedArticles } from '@/lib/articles'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')

  if (!category) {
    return NextResponse.json({ error: 'Category not specified' }, { status: 400 })
  }

  try {
    const articles = await getRelatedArticles(category)
    return NextResponse.json({ articles })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to load related articles.' },
      { status: 500 }
    )
  }
}
