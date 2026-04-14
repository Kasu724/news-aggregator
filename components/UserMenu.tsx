'use client'

import type { User } from '@supabase/supabase-js'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { supabase } from '@/lib/supabaseClient'

export default function UserMenu() {
  const [user, setUser] = useState<User | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let isMounted = true

    supabase.auth.getUser().then(({ data }) => {
      if (isMounted) {
        setUser(data.user)
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (!user) {
    return (
      <Link href="/auth" className="user-cta">
        Login / Sign Up
      </Link>
    )
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setOpen(false)
  }

  return (
    <div className="user-menu">
      <button
        type="button"
        className="avatar-button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Toggle user menu"
      >
        <img
          src={user.user_metadata?.avatar_url ?? '/icons/myNewsIcon.png'}
          alt="Profile"
          className="avatar-image"
        />
      </button>
      {open ? (
        <div className="user-menu__dropdown">
          <Link href="/settings" className="user-menu__item" onClick={() => setOpen(false)}>
            Settings
          </Link>
          <button type="button" onClick={handleSignOut} className="user-menu__item">
            Sign Out
          </button>
        </div>
      ) : null}
    </div>
  )
}
