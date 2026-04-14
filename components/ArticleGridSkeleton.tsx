type ArticleGridSkeletonProps = {
  count?: number
}

export default function ArticleGridSkeleton({ count = 15 }: ArticleGridSkeletonProps) {
  return (
    <section className="news-grid">
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="news-card news-card--skeleton"
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <div className="news-card__media skeleton-block" />
          <div className="news-card__body">
            <div className="skeleton-block h-6 w-full" />
            <div className="skeleton-block h-4 w-2/3" />
            <div className="skeleton-block mt-2 h-8 w-28 rounded-full" />
          </div>
        </div>
      ))}
    </section>
  )
}
