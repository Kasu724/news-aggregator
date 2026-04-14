import 'server-only'

import { serverSupabase } from '@/lib/serverSupabase'

type ArticleRow = {
  id: number
  title: string
  description: string | null
  image_url: string | null
  url: string
  published_at: string | null
  category: string | null
}

export type Article = Omit<ArticleRow, 'category'> & {
  category: string
}

const articleSelect = 'id, title, description, image_url, url, published_at, category'

function mapArticle(article: ArticleRow): Article {
  return {
    ...article,
    category: formatCategory(article.category),
  }
}

export function formatCategory(category: string | null | undefined): string {
  const value = category?.trim()
  return value || 'General'
}

export function splitArticleTitle(title: string) {
  const separatorIndex = title.lastIndexOf(' - ')

  if (separatorIndex === -1) {
    return {
      headline: title.trim(),
      publisher: '',
    }
  }

  return {
    headline: title.slice(0, separatorIndex).trim(),
    publisher: title.slice(separatorIndex + 3).trim(),
  }
}

export async function getArticles(query?: string | null): Promise<Article[]> {
  const trimmedQuery = query?.trim() ?? ''

  let request = serverSupabase
    .from('articles')
    .select(articleSelect)
    .order('published_at', { ascending: false })
    .limit(50)

  if (trimmedQuery) {
    request = request.ilike('title', `%${trimmedQuery}%`)
  }

  const { data, error } = await request

  if (error) {
    throw new Error(error.message)
  }

  return (data ?? []).map(mapArticle)
}

export async function getRelatedArticles(category: string): Promise<Article[]> {
  const { data, error } = await serverSupabase
    .from('articles')
    .select(articleSelect)
    .eq('category', category)
    .order('published_at', { ascending: false })
    .limit(20)

  if (error) {
    throw new Error(error.message)
  }

  return (data ?? []).map(mapArticle)
}

export async function getArticleById(id: string | number): Promise<Article | null> {
  const { data, error } = await serverSupabase
    .from('articles')
    .select(articleSelect)
    .eq('id', id)
    .maybeSingle()

  if (error) {
    throw new Error(error.message)
  }

  return data ? mapArticle(data) : null
}
