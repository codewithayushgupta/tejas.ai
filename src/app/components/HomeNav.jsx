'use client'
import Link from 'next/link'

export function HomeNav(){
  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 bg-base-900/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-glow"/>
          <span className="text-sm text-white/80">TEJAS</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Link href="/auth/login" className="text-white/80 hover:text-white">Sign In</Link>
          <Link href="/auth/signup" className="rounded-xl bg-cyan-400/90 px-4 py-2 text-black font-medium hover:bg-cyan-300">Get Started</Link>
        </div>
      </div>
    </nav>
  )
}
