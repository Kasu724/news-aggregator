import ArticleGrid from '@/components/ArticleGrid'
import { getArticles } from '@/lib/articles'

type ResultsPageProps = {
  searchParams: Promise<{ search_query?: string }>
}

export default async function ResultsPage({ searchParams }: ResultsPageProps) {
  const params = await searchParams
  const query = params.search_query?.trim() ?? ''
  const articles = await getArticles(query)

  return (
    <section className="page-stack">
      <header className="page-header">
        <p className="page-eyebrow">Search</p>
        <h1 className="page-title">
          {query ? `Results for "${query}"` : 'Latest classified stories'}
        </h1>
        <p className="page-subtitle">
          Open a card to jump straight to the original article source.
        </p>
      </header>

      <ArticleGrid
        articles={articles}
        emptyMessage={query ? `No articles found for "${query}".` : 'No articles found.'}
        externalLinks
      />
    </section>
  )
}
