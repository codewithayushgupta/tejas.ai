'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/app/stores/useAuthStore'
import { useTenantStore } from '@/app/stores/useTenantStore'

export default function Login(){
  const router = useRouter()
  const { login } = useAuthStore()
  const { orgs, setOrg } = useTenantStore()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!username || !password) return
    const orgId = orgs[0].id // choose default org; or look up by username in your backend
    setOrg(orgId)
    login({ id: 'u1', email: username, orgId })
    router.push(`/orgs/${orgId}/dashboard`)
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-white/80 mb-1">Username or Email</label>
          <input
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            type="text"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            placeholder="you@company.com"
            autoComplete="username"
          />
        </div>
        <div>
          <label className="block text-sm text-white/80 mb-1">Password</label>
          <input
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            type="password"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-cyan-400/90 px-5 py-3 text-black font-medium hover:bg-cyan-300"
        >
          Continue
        </button>
      </form>
    </main>
  )
}
