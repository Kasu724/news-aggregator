// Run with "node scripts/ingest.js"

import dotenv from 'dotenv'
import fetch from 'node-fetch'
import { createClient } from '@supabase/supabase-js'

import { getCategory } from '../utils/categorizer.mjs'

dotenv.config({ path: './.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseKey =
  process.env.SUPABASE_SECRET_KEY ??
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  supabasePublishableKey

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables for ingestion.')
}

if (!process.env.NEWSAPI_KEY) {
  throw new Error('Missing NEWSAPI_KEY.')
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function ingest() {
  const response = await fetch(
    `https://newsapi.org/v2/top-headlines?country=us&pageSize=50&apiKey=${process.env.NEWSAPI_KEY}`
  )

  if (!response.ok) {
    throw new Error(`NewsAPI request failed: ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()

  if (!payload.articles) {
    throw new Error('No articles returned from NewsAPI.')
  }

  for (const item of payload.articles) {
    const { title, description, url, urlToImage, publishedAt } = item

    if (!title || !url) {
      continue
    }

    const fullText = [title, description].filter(Boolean).join(' ')
    const category = await getCategory(fullText)

    const { error } = await supabase.from('articles').upsert(
      {
        title,
        description,
        url,
        image_url: urlToImage,
        published_at: publishedAt,
        category,
      },
      { onConflict: 'url' }
    )

    if (error) {
      console.error(`Upsert error for "${title}":`, error.message)
    } else {
      console.log(`Upserted "${title}" as ${category}`)
    }
  }

  console.log('Ingestion complete.')
}

ingest().catch((error) => {
  console.error('Error during ingestion:', error instanceof Error ? error.message : error)
  process.exit(1)
})
