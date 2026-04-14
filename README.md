# myNews

`myNews` is the current foundation for a personalized news aggregator.

Today the app does three concrete things:

1. Fetches top US headlines from NewsAPI.
2. Sends each article's title and description to a local FastAPI classifier backed by Hugging Face's `classla/multilingual-IPTC-news-topic-classifier`.
3. Stores the classified articles in Supabase and renders them in a social/video-style card grid.

It does **not** yet implement per-user recommendation or ranking logic. The current product is an ingestion + classification + browsing workflow with auth scaffolding.

## Stack

- Next.js 15 App Router
- React 19
- Tailwind CSS 4
- Supabase for article storage and auth
- Python FastAPI + Transformers for topic classification
- NewsAPI for headline ingestion

## Current Features

- Homepage with the latest ingested articles from Supabase
- Search page that filters by article title and opens source articles in a new tab
- Single-article detail page with image, publisher, description, and source link
- Supabase Auth UI for email/password and Google OAuth
- API routes for article lists, related articles, and individual article lookup
- Manual ingestion script for pulling, classifying, and upserting headlines

## Project Layout

```text
app/
  api/                  Next.js API routes
  article/[id]/         Article detail page
  auth/                 Login / signup page
  results/              Search results page
components/             Shared UI components
classifier-service/     FastAPI topic classifier
lib/                    Supabase clients and article helpers
scripts/                Manual ingestion script
utils/                  Shared utility modules
```

## Prerequisites

- Node.js 20+
- Python 3.10+
- A Supabase project
- A NewsAPI key
- Internet access the first time the classifier downloads the Hugging Face model

## Environment Variables

Create `.env.local` in the project root. `.env.example` shows the expected values.

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
SUPABASE_SECRET_KEY=...
NEWSAPI_KEY=...
CLASSIFIER_SERVICE_URL=http://localhost:8000
```

What each value is for:

- `NEXT_PUBLIC_SUPABASE_URL`
  Your Supabase project URL. Used by both the browser-side auth client and the server-side article code.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
  The public publishable key for Supabase. Used by the browser client in [lib/supabaseClient.ts](C:/Users/Kevin/Projects/news-aggregator/lib/supabaseClient.ts) for login, signup, and OAuth.
- `SUPABASE_SECRET_KEY`
  Server-only secret key used by [lib/serverSupabase.ts](C:/Users/Kevin/Projects/news-aggregator/lib/serverSupabase.ts) and [scripts/ingest.js](C:/Users/Kevin/Projects/news-aggregator/scripts/ingest.js). This is the current Supabase-style server key for reading articles and upserting rows without opening your table to the public client role.
- `NEWSAPI_KEY`
  Used only by [scripts/ingest.js](C:/Users/Kevin/Projects/news-aggregator/scripts/ingest.js) to fetch headlines from NewsAPI.
- `CLASSIFIER_SERVICE_URL`
  Used by the ingest script to send article text to the local FastAPI classifier. It defaults to `http://localhost:8000`, so you can omit it if you keep the classifier on the default port.

Important distinction:

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are not private secrets. They are safe to expose to the browser.
- `SUPABASE_SECRET_KEY` and `NEWSAPI_KEY` are private secrets and should stay server-side only.

Backward compatibility note:

- The code currently still falls back to `NEXT_PUBLIC_SUPABASE_ANON_KEY` if you already have that in `.env.local`, but the repo now documents the current Supabase name: `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- The code also still falls back to `SUPABASE_SERVICE_ROLE_KEY` if you already have that in `.env.local`, but the repo now documents the current Supabase name: `SUPABASE_SECRET_KEY`.

### Do You Need a Hugging Face Token?

No, not for this repo as it exists today.

The classifier service in [classifier-service/main.py](C:/Users/Kevin/Projects/news-aggregator/classifier-service/main.py) loads the public model `classla/multilingual-IPTC-news-topic-classifier` directly through `transformers`. That means:

- No Hugging Face token is required for normal local development.
- The first run will download the model weights from Hugging Face Hub.
- If Hugging Face ever rate-limits you, or if you swap to a gated/private model later, then adding an `HF_TOKEN` or `HUGGINGFACE_HUB_TOKEN` in your shell environment can help. The current repo does not require or read that token explicitly.

## Supabase Setup

This repo does not include migrations, so local setup is manual.

### 1. Create a Supabase project

Create a new project in Supabase and wait for the database to finish provisioning.

### 2. Copy the project URL and keys

From your Supabase project dashboard, the easiest place to grab these is the project's **Connect** dialog. Supabase also exposes all keys in **Settings -> API Keys**.

Copy:

- Project URL into `NEXT_PUBLIC_SUPABASE_URL`
- Publishable key into `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- Secret key into `SUPABASE_SECRET_KEY`

The current code expects:

- browser auth to use the publishable key
- server-side article reads to use the secret key when present
- the ingest script to use the secret key when present

### 3. Create the `articles` table

Run this SQL in the Supabase SQL editor:

```sql
create table public.articles (
  id bigint generated by default as identity primary key,
  title text not null,
  description text,
  url text not null unique,
  image_url text,
  published_at timestamptz,
  category text
);
```

### 4. Decide how you want to handle RLS

Recommended for local development:

- keep `SUPABASE_SECRET_KEY` in `.env.local`
- use it only on the server
- do not expose it in browser code

With that setup, the server and ingest script can read/write articles without you creating permissive article policies for the anon role.

If you intentionally want to run without `SUPABASE_SECRET_KEY`, then you need RLS policies for the client role to read and upsert rows in `articles`.

### 5. Configure auth providers

The frontend auth UI in [app/auth/page.tsx](C:/Users/Kevin/Projects/news-aggregator/app/auth/page.tsx) supports:

- email/password auth
- Google OAuth

For local development:

- enable email/password auth in Supabase Auth
- set your site URL to `http://localhost:3000`
- if you want Google login, enable the Google provider in Supabase and configure its Google client credentials there

If you only care about local development and do not need Google sign-in yet, you can skip Google provider setup entirely.

### 6. Optional auth quality-of-life settings

Depending on how you want to test locally:

- keep email confirmation enabled if you want the full signup flow
- disable email confirmation temporarily if you want faster local signup testing

## Local Development

### 1. Clone and install dependencies

```bash
git clone <your-fork-or-repo-url>
cd news-aggregator
npm install
```

### 2. Create `.env.local`

Copy [.env.example](C:/Users/Kevin/Projects/news-aggregator/.env.example) into `.env.local` and fill in your Supabase and NewsAPI values.

```bash
copy .env.example .env.local
```

On macOS/Linux:

```bash
cp .env.example .env.local
```

### 3. Start the classifier service

```bash
cd classifier-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Notes:

- On macOS/Linux, activate the virtual environment with `source venv/bin/activate`.
- The first start may take a while because `transformers` will download the public model from Hugging Face Hub.
- The classifier reads `.env.local` from the repo root, not from `classifier-service/`.

### 4. Ingest articles into Supabase

From the repo root:

```bash
node scripts/ingest.js
```

The script:

1. Pulls the latest top headlines from NewsAPI.
2. Classifies each article using the local FastAPI service.
3. Upserts the results into the `articles` table using `url` as the conflict key.

### 5. Run the Next.js app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Optional: test auth locally

- Open `http://localhost:3000/auth`
- Test email/password signup or login
- If Google OAuth is enabled in Supabase, test the Google sign-in flow there as well

## API Routes

- `GET /api/articles?q=term`
  Returns the latest articles, filtered by title when `q` is present.
- `GET /api/articles/related?category=Sports`
  Returns up to 20 articles in the same category.
- `GET /api/article?id=123`
  Returns a single article by id.

## Notes on Personalization

The repo name and UI direction point toward a personalized feed, but personalization itself is not implemented yet. The current codebase is best understood as:

- a classified news feed
- a Supabase-backed article store
- a starting point for future user-specific ranking or recommendation work
