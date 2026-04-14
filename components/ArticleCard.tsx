import Link from 'next/link'

import type { Article } from '@/lib/articles'
import { splitArticleTitle } from '@/lib/articles'

type ArticleCardProps = {
  article: Article
  href?: string
  external?: boolean
}

export default function ArticleCard({
  article,
  href = `/article/${article.id}`,
  external = false,
}: ArticleCardProps) {
  const { headline, publisher } = splitArticleTitle(article.title)

  return (
    <Link
      href={href}
      className="news-card"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <div className="news-card__media">
        {article.image_url ? (
          <img src={article.image_url} alt={article.title} className="news-card__image" />
        ) : (
          <div className="news-card__placeholder">
            <img
              src="/icons/photo.png"
              alt="No image available"
              className="news-card__placeholder-icon"
            />
          </div>
        )}
      </div>

      <div className="news-card__body">
        <h2 className="news-card__title" title={headline}>
          {headline}
        </h2>
        {publisher ? <p className="news-card__publisher">{publisher}</p> : null}
        <span className="category-pill">{article.category}</span>
      </div>
    </Link>
  )
}
