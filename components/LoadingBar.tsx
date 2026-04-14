'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

import '@/styles/nprogress.css'

export default function LoadingBar() {
  const pathname = usePathname()

  useEffect(() => {
    NProgress.configure({ showSpinner: false, trickleSpeed: 180 })
  }, [])

  useEffect(() => {
    NProgress.start()

    const timer = setTimeout(() => {
      NProgress.done()
    }, 350)

    return () => {
      clearTimeout(timer)
      NProgress.done()
    }
  }, [pathname])

  return null
}
