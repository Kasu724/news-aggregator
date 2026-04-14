'use client'

import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

export default function SearchBar() {
  const router = useRouter()
  const [query, setQuery] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()

    const trimmedQuery = query.trim()
    const nextRoute = trimmedQuery
      ? `/results?search_query=${encodeURIComponent(trimmedQuery)}`
      : '/results'

    router.push(nextRoute)
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <label htmlFor="article-search" className="sr-only">
        Search articles
      </label>
      <input
        id="article-search"
        type="text"
        placeholder="Search articles..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="search-input"
      />
      <button type="submit" className="search-submit" aria-label="Search articles">
        <img src="/icons/search.png" alt="" className="h-5 w-auto" />
      </button>
    </form>
  )
}
