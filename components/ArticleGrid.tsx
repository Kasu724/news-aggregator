import ArticleCard from '@/components/ArticleCard'
import type { Article } from '@/lib/articles'

type ArticleGridProps = {
  articles: Article[]
  emptyMessage: string
  externalLinks?: boolean
}

export default function ArticleGrid({
  articles,
  emptyMessage,
  externalLinks = false,
}: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <section className="empty-state">
        <p>{emptyMessage}</p>
      </section>
    )
  }

  return (
    <section className="news-grid">
      {articles.map((article) => (
        <ArticleCard
          key={article.id}
          article={article}
          href={externalLinks ? article.url : undefined}
          external={externalLinks}
        />
      ))}
    </section>
  )
}
