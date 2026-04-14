import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getArticleById, splitArticleTitle } from '@/lib/articles'

type ArticleDetailPageProps = {
  params: Promise<{ id: string }>
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { id } = await params
  const article = await getArticleById(id)

  if (!article) {
    return notFound()
  }

  const { headline, publisher } = splitArticleTitle(article.title)

  return (
    <section className="page-stack">
      <article className="article-shell">
        <div className="article-header">
          <Link href="/" className="back-link">
            Back
          </Link>

          <div className="article-heading">
            <span className="category-pill">{article.category}</span>
            <h1 className="article-title">{headline}</h1>
            {publisher ? <p className="article-publisher">{publisher}</p> : null}
          </div>

          <div className="article-header-spacer" />
        </div>

        <div className="article-media">
          {article.image_url ? (
            <img src={article.image_url} alt={headline} className="article-image" />
          ) : (
            <div className="article-placeholder" />
          )}

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="article-cta"
          >
            View Full Article
          </a>
        </div>

        <div>
          {article.description ? (
            <p className="article-description">{article.description}</p>
          ) : (
            <p className="article-empty-copy">No description available.</p>
          )}
        </div>
      </article>
    </section>
  )
}
