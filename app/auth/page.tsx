'use client'

import { useState } from 'react'

import { supabase } from '@/lib/supabaseClient'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleEmailAuth = async () => {
    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) return alert(error.message)
      alert('Account created! Check your inbox to confirm.')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return alert(error.message)
      alert('Logged in!')
    }
  }

  const handleGoogleAuth = async () => {
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' })
    if (error) alert(error.message)
  }

  return (
    <div className="auth-shell">
      <section className="auth-panel">
        <div className="auth-panel__intro">
          <p className="page-eyebrow">myNews</p>
          <h1 className="auth-panel__title">Sign in to keep your news feed in reach.</h1>
          <p className="auth-panel__copy">
            The current app uses Supabase Auth for email/password and Google sign-in. Article
            ingestion and classification stay separate from authentication.
          </p>
        </div>

        <div className="auth-panel__form">
          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${mode === 'login' ? 'auth-tab--active' : ''}`}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={`auth-tab ${mode === 'signup' ? 'auth-tab--active' : ''}`}
              onClick={() => setMode('signup')}
            >
              Create Account
            </button>
          </div>

          <div className="auth-form-stack">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="auth-input"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="auth-input"
            />

            <button type="button" onClick={handleEmailAuth} className="auth-submit">
              {mode === 'login' ? 'Login' : 'Create Account'}
            </button>

            <div className="auth-divider">or</div>

            <button type="button" onClick={handleGoogleAuth} className="auth-google">
              Continue with Google
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
