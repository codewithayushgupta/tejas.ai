'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/app/stores/useAuthStore'
import { useTenantStore } from '@/app/stores/useTenantStore'

export default function Signup(){
  const router = useRouter()
  const { signup } = useAuthStore()
  const { orgs, setOrg } = useTenantStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!name || !email || !password) return
    const orgId = orgs[1]?.id || orgs[0].id
    setOrg(orgId)
    signup({ id:'u2', email, orgId })
    // after signup, take the admin to model setup
    router.push(`/orgs/${orgId}/settings`)
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-white/80 mb-1">Full Name</label>
          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            type="text"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label className="block text-sm text-white/80 mb-1">Work Email</label>
          <input
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            type="email"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            placeholder="you@company.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label className="block text-sm text-white/80 mb-1">Password</label>
          <input
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            type="password"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
            placeholder="Create a password"
            autoComplete="new-password"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-xl bg-cyan-400/90 px-5 py-3 text-black font-medium hover:bg-cyan-300"
        >
          Create & Continue
        </button>
      </form>
    </main>
  )
}
