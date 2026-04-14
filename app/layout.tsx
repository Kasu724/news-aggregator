import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Link from 'next/link'

import LoadingBar from '@/components/LoadingBar'
import SearchBar from '@/components/SearchBar'
import UserMenu from '@/components/UserMenu'

import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'myNews',
  description: 'News ingestion, classification, and browsing app',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} app-shell antialiased`}>
        <LoadingBar />
        <header className="app-header">
          <div className="topbar">
            <div className="brand-slot">
              <Link href="/" className="brand-link" aria-label="Go to the homepage">
                <img src="/icons/mainIcon.png" alt="myNews Icon" className="brand-icon" />
                <img src="/icons/logo.png" alt="myNews logo" className="brand-wordmark" />
              </Link>
            </div>

            <div className="search-slot">
              <SearchBar />
            </div>

            <div className="user-slot">
              <UserMenu />
            </div>
          </div>
        </header>

        <main className="content-shell">
          <aside className="content-rail">
            <nav className="content-rail-inner" aria-label="Sidebar">
              <Link href="/" className="rail-link">
                Home
              </Link>
            </nav>
          </aside>

          <div className="page-content">{children}</div>
        </main>
      </body>
    </html>
  )
}
