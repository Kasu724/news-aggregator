import ArticleGrid from '@/components/ArticleGrid'
import { getArticles } from '@/lib/articles'

type HomePageProps = {
  searchParams: Promise<{ q?: string }>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams
  const articles = await getArticles(params.q)

  return <ArticleGrid articles={articles} emptyMessage="No articles found." />
}
